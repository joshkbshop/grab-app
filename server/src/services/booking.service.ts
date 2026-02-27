import BookingArgs from "@/lib/interface/booking";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, Booking } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  BookingAssignedEmail,
  BookingCancelledEmail,
  BookingCompletedEmail,
  BookingConfirmationEmail,
  BookingConfirmedEmail,
  BookingInvoiceEmail,
  BookingPaidEmail,
} from "@/lib/email/bookingConfirmation";
import { format, addMinutes } from "date-fns";
import { socket } from "@/lib/socket";
import { select } from "@/lib/util";

export async function GetAllBookings({
  filter: { orderBy, sortBy, search },
  first,
  after,
  user_id,
  branch_id,
  schedule_end_time,
  schedule_start_time,
  status,
  type,
}: BookingArgs) {
  const where: Prisma.BookingWhereInput = {
    is_deleted: false,
    ...(type ? { type } : {}),
    ...(status ? { status } : {}),
    ...(schedule_start_time && schedule_end_time
      ? {
          AND: [
            { schedule_start_time: { lte: new Date(schedule_end_time) } },
            { schedule_end_time: { gte: new Date(schedule_start_time) } },
          ],
        }
      : {}),
    ...(search
      ? {
          OR: [
            { booking_id: { contains: search, mode: "insensitive" } },
            {
              customer: {
                Profile: {
                  OR: [
                    { first_name: { contains: search, mode: "insensitive" } },
                    { last_name: { contains: search, mode: "insensitive" } },
                  ],
                },
              },
            },
          ],
        }
      : {}),
    ...(user_id && {
      customer: {
        user_id,
      },
    }),
    ...(branch_id && {
      branch: {
        branch_id,
      },
    }),
  };

  let result;

  result = await prisma.booking.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { booking_id: after },
    }),

    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      service: true,
      branch: true,
      items: {
        include: {
          DurationPrice: {
            include: {
              service: true,
            },
          },
          addons: {
            include: {
              durationPrice: {
                include: {
                  service: true,
                },
              },
            },
          },
        },
      },
      customer: {
        include: {
          Profile: true,
        },
      },
      therapist: {
        include: {
          Profile: true,
        },
      },
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Booking, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.booking_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].booking_id
        : "",
    },
    totalCount: await prisma.booking.count({ where }),
  });
}

export async function GetBookingById(id: string) {
  return await prisma.booking.findFirst({
    where: { booking_id: id },
    select: {
      booking_id: true,
      amount: true,
      schedule_start_time: true,
      schedule_end_time: true,
      status: true,
      type: true,

      therapist: {
        select: {
          user_id: true,
          email: true,
          Profile: {
            select: { first_name: true, last_name: true },
          },
        },
      },
      customer: {
        select: {
          user_id: true,
          email: true,
          Profile: {
            select: {
              first_name: true,
              last_name: true,
              Address: {
                select: {
                  address_line1: true,
                  address_line2: true,
                  city: true,
                  province: true,
                  zip_code: true,
                },
              },
            },
          },
        },
      },

      branch: {
        select: {
          name: true,
        },
      },
      service: {
        select: {
          name: true,
        },
      },
      items: {
        select: {
          booking_item_id: true,
          DurationPrice: {
            select: {
              duration_price_id: true,
              duration: true,
              price: true,
              service: {
                select: {
                  name: true,
                },
              },
            },
          },
          addons: {
            select: {
              booking_item_addon_id: true,
              durationPrice: {
                select: {
                  duration_price_id: true,
                  duration: true,
                  price: true,
                  service: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
      BookingLogs: true,
    },
  });
}
export async function CreateBooking(data: any) {
  const booking = await prisma.$transaction(
    async (tx) => {
      const durationPrice = await tx.durationPrice.findFirst({
        where: {
          service_id: data.service_id,
          duration: data.duration,
        },
      });

      if (!durationPrice) {
        throw new Error(
          "Duration price not found for this service and duration.",
        );
      }

      const startTime = new Date(data.schedule_start_time);
      if (isNaN(startTime.getTime())) {
        throw new Error("Invalid schedule_start_time");
      }

      const endTime = new Date(startTime.getTime() + data.duration * 60000);

      let finalAmount = durationPrice.price;

      if (data.type === "home-service") {
        finalAmount += 100;
      }

      const result = await tx.booking.create({
        data: {
          amount: finalAmount,
          status: data.status,
          type: data.type,
          schedule_start_time: startTime,
          schedule_end_time: endTime,
          branch: {
            connect: { branch_id: data.branch_id },
          },

          service: {
            connect: { service_id: data.service_id },
          },

          customer: {
            connect: { user_id: data.customer_id },
          },

          items: {
            create: [
              {
                duration_price_id: durationPrice.duration_price_id,
                service_id: durationPrice.service_id,
              },
            ],
          },
        },

        select,
      });

      await tx.bookingLogs.create({
        data: {
          booking: {
            connect: { booking_id: result.booking_id },
          },
          metadata: {
            status: "CREATED",
            start_time: new Date().toISOString(),
            end_time: null,
          },
        },
      });

      await prisma.logs.create({
        data: {
          action: "Booking Created",
          description: `Booked a Massage session at ${result.branch?.name}`,
          type: "warning",
          user: {
            connect: { user_id: result.customer.user_id },
          },
        },
      });

      BookingConfirmationEmail({
        to: result.customer.email,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          booking_id: result.booking_id.slice(-8),
          amount: result.amount,
          branch_name: result.branch?.name as string,
          type: result.type.replaceAll("-", " ").toUpperCase(),
          schedule_start_time: format(
            result.schedule_start_time,
            "MMMM dd, yyyy hh:mm aa",
          ),
          schedule_end_time: format(
            result.schedule_end_time,
            "MMMM dd, yyyy hh:mm a",
          ),
          duration: durationPrice.duration,
          service_name: result.service?.name as string,
          status: result.status,
        },
      });

      socket().emit("booking:create", result, {
        user_id: result.customer.user_id,
      });

      return result;
    },
    {
      maxWait: 5000,
      timeout: 10000,
    },
  );

  socket().emit("booking:created", booking);

  return booking;
}

export async function UpdateBookingStatus(
  data: { status: string },
  id: string,
) {
  const now = new Date();

  const result = await prisma.booking.update({
    where: { booking_id: id },
    data: { status: data.status },
    select,
  });

  const metadata: any = {
    status: data.status,
    start_time: new Date().toISOString(),
    end_time: data.status === "COMPLETED" ? now.toISOString() : null,
  };

  await prisma.bookingLogs.create({
    data: {
      metadata,
      booking: {
        connect: { booking_id: result.booking_id },
      },
    },
  });

  switch (data.status) {
    case "CONFIRMED":
      BookingConfirmedEmail({
        to: result.customer.email as string,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          amount: result.amount,
          branch_name: result.branch?.name as string,
          duration: parseInt(String(result.items[0].DurationPrice?.duration)),
          schedule_end_time: format(result.schedule_end_time, "MMMM dd, yyyy"),
          schedule_start_time: format(
            result.schedule_start_time,
            "MMMM dd, yyyy",
          ),
          service_name: result.service?.name as string,
          status: result.status,
          type: result.type,
          booking_id: result.booking_id.slice(-8),
        },
      });

      socket().emit("bookingUpdateStatus:updated", {
        booking_id: id,
        status: "CONFIRMED",
      });
      return result;
    case "ASSIGNED":
      BookingAssignedEmail({
        to: result.customer.email as string,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          booking_id: result.booking_id.slice(-8),
          amount: result.amount,
          branch_name: result.branch?.name as string,
          schedule_end_time: format(
            result.schedule_end_time,
            "MMMM dd, yyyy hh:mm aa",
          ),
          schedule_start_time: format(
            result.schedule_start_time,
            "MMMM dd, yyyy hh:mm aa",
          ),
          type: result.branch?.name as string,
          service_name: result.service?.name as string,
          status: result.status,
          duration: parseInt(String(result.items[0].DurationPrice?.duration)),
        },
      });

      return result;
    case "START":
      socket().emit("bookingUpdateStatus:updated", {
        booking_id: id,
        status: "START",
      });
      return { message: "Session started" };
      break;
    case "COMPLETED":
      const invoiceItems = result.items.map((item) => {
        if (
          item.DurationPrice?.duration === undefined ||
          item.DurationPrice?.price === undefined ||
          item.DurationPrice?.service.name === undefined
        ) {
          throw new Error(
            "Invalid booking item: missing duration, price, or service name",
          );
        }
        return {
          DurationPrice: {
            duration: item.DurationPrice.duration,
            price: item.DurationPrice.price,
            service: {
              name: item.DurationPrice.service.name,
            },
          },
          add_ons: item.addons.map((extra) => ({
            name: `${extra.durationPrice.duration ?? 0} min Add-on`,
            price: extra.durationPrice.price ?? 0,
          })),
        };
      });

      await BookingCompletedEmail({
        to: result.customer.email as string,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          booking_id: result.booking_id.slice(-8),
          branch_name: result.branch?.name as string,
          schedule_start_time: result.schedule_start_time.toISOString(),
          schedule_end_time: result.schedule_end_time.toISOString(),
          type: result.type,
          status: result.status,
          items: invoiceItems,
        },
      });

      await BookingInvoiceEmail({
        to: result.customer.email as string,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          booking_id: result.booking_id.slice(-8),
          branch_name: result.branch?.name as string,
          schedule_start_time: result.schedule_start_time.toISOString(),
          schedule_end_time: result.schedule_end_time.toISOString(),
          type: result.type,
          status: result.status,
          items: invoiceItems,
        },
        paymentUrl: "http://localhost:3000/paytNow",
      });
      socket().emit("bookingUpdateStatus:updated", {
        booking_id: id,
        status: "COMPLETED",
      });
      return result;
    case "END":
      socket().emit("bookingUpdateStatus:updated", {
        booking_id: id,
        status: "END",
      });
      return { message: "Session ended" };
      break;
    case "CANCELED":
      BookingCancelledEmail({
        to: result.customer.email,
        name: `${result.customer.Profile?.first_name} ${result.customer.Profile?.last_name}`,
        booking: {
          amount: result.amount,
          booking_id: result.booking_id.slice(-8),
          branch_name: result.branch?.name as string,
          duration: parseInt(String(result.items[0].DurationPrice?.duration)),
          schedule_end_time: format(
            result.schedule_end_time,
            "MMMM dd, yyyy hh:mm a",
          ),
          schedule_start_time: format(
            result.schedule_start_time,
            "MMMM dd, yyyy hh:mm a",
          ),
          service_name: result.service?.name as string,
          status: result.status,
          type: result.type.replaceAll("-", " ").toUpperCase(),
        },
      });
      await prisma.logs.create({
        data: {
          action: "Booking Cancelled",
          description: `Cancelled ${result.service?.name}`,
          type: "warning",
          user: {
            connect: { user_id: result.customer.user_id },
          },
        },
      });
      return result;
    case "PAID":
      await prisma.survey.create({
        data: {
          survey_no: result.booking_id.slice(-8),
          status: "PENDING",

          heard_about_us: "N/A",
          therapist_feedback: "N/A",
          cleanliness_rating: "N/A",
          overall_satisfaction: "N/A",
          recommend_likelihood: "N/A",
          staff_feedback: "N/A",
          comments: "",

          booking: { connect: { booking_id: result.booking_id } },
          customer: { connect: { user_id: result.customer.user_id } },
          therapist: { connect: { user_id: result.therapist.user_id } },

          ...(result.branch?.branch_id && {
            branch: { connect: { branch_id: result.branch.branch_id } },
          }),

          ...(result.service?.service_id && {
            service: { connect: { service_id: result.service.service_id } },
          }),
        },
      });

      socket().emit("bookingUpdateStatus:updated", {
        booking_id: id,
        status: "PAID",
      });

      return result;

      break;

    default:
      console.log("Unhandled status:", data.status);
      break;
  }

  return result;
}
export async function AddOnBookingToItem(id: string, data: any) {
  const booking = await prisma.$transaction(async (tx) => {
    const addon = await tx.durationPrice.findUnique({
      where: { duration_price_id: data.duration_price_id },
    });

    if (!addon) {
      return { message: "Addon not found" };
    }

    // Update booking item with addon
    const bookingItem = await tx.bookingItem.update({
      where: { booking_item_id: id },
      data: {
        addons: {
          create: [{ duration_price_id: data.duration_price_id }],
        },
      },
      include: { booking: true },
    });

    // Calculate new schedule_end_time
    let newEndTime = bookingItem.booking.schedule_end_time;
    if (addon.duration) {
      // Assuming addon.duration is in minutes
      newEndTime = addMinutes(
        new Date(bookingItem.booking.schedule_end_time),
        addon.duration,
      );
    }

    // Update booking amount and schedule_end_time
    await tx.booking.update({
      where: { booking_id: bookingItem.booking_id },
      data: {
        amount: {
          increment: addon.price,
        },
        schedule_end_time: newEndTime,
      },
    });

    return bookingItem;
  });

  socket().emit("bookingAddOnItem:added", booking);
  return booking;
}

export async function TherapistToBooking(id: string, data: any) {
  const booking = await prisma.booking.update({
    where: { booking_id: id },
    data: {
      therapist: { connect: { user_id: data.user_id } },
    },
  });

  await prisma.bookingLogs.create({
    data: {
      metadata: {
        status: "ASSIGN",
        start_time: new Date().toISOString(),
        end_time: null,
      },
      booking: {
        connect: { booking_id: booking.booking_id },
      },
    },
  });

  socket().emit("bookingTherapist:added", booking);

  return booking;
}

export async function AssignYourSelf(booking_id: string, user_id: string) {
  return await prisma.booking.update({
    data: {
      therapist: {
        connect: { user_id },
      },
    },
    where: {
      booking_id,
    },
  });
}
