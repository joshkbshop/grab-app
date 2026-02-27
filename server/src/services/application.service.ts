import { ApplicationRejectedEmail } from "@/lib/email/applicationRejected";
import { ApplicationReviewedEmail } from "@/lib/email/applicationReviewed";
import { ApplicationReceivedEmail } from "@/lib/email/applicationtSet";
import { ApplicationApprovedEmail } from "@/lib/email/applicatoinApproved";
import { Application, Prisma } from "@/lib/generated/prisma/client";
import ApplicationArgs from "@/lib/interface/application";
import ResultFn from "@/lib/pagination/cursorPagination";
import { prisma } from "@/lib/prisma";

export async function GetAllApplication({
  first,
  after,
  status,
  date_start_time,
  date_end_time,
  filter: { orderBy, sortBy, search },
}: ApplicationArgs) {
  const where: Prisma.ApplicationWhereInput = {
    is_deleted: false,
    ...(status && {
      status,
    }),
    ...(search && {
      OR: [
        {
          first_name: { contains: search, mode: "insensitive" },
        },
        {
          last_name: { contains: search, mode: "insensitive" },
        },
      ],
    }),
    ...(date_start_time &&
      date_end_time && {
        created_at: {
          gte: new Date(date_start_time),
          lte: new Date(date_end_time),
        },
      }),
  };

  const result = await prisma.application.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { application_id: after },
    }),
    take: first + 1,
    orderBy: { [orderBy]: sortBy },
    include: {
      Media: true,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Application, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.application_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].application_id
        : "",
    },
    totalCount: await prisma.application.count({ where }),
  });
}

export async function GetApplicationById(id: string) {
  return await prisma.application.findFirst({
    where: { application_id: id },
    include: {
      Media: true,
    },
  });
}

export async function CreateApplication(data: any) {
  const result = await prisma.application.create({
    data: {
      address_line1: data.address_line1,
      address_line2: data.address_line2,
      city: data.city,
      email: data.email,
      first_name: data.first_name,
      last_name: data.last_name,
      gender: data.gender,
      phone: data.phone,
      province: data.province,
      resume_type: data.resume_type,
      resume_url: data.resume_url,
      status: "PENDING",
      zip_code: data.zip_code,
      remarks: data.remarks,
      Media: {
        createMany: {
          data: data.certificates.map((c: { url: string; type: string }) => ({
            url: c.url,
            type: c.type,
          })),
        },
      },
    },
  });

  ApplicationReceivedEmail({
    to: result.email,
    name: `${result.first_name} ${result.last_name}`,
  });

  return result;
}

export async function ApplicationStatus(data: any) {
  let result;

  switch (data.status) {
    case "REVIEWED":
      result = await prisma.application.update({
        data: {
          status: data.status,
        },
        where: { application_id: data.id },
      });

      ApplicationReviewedEmail({
        name: `${result.first_name} ${result.last_name}`,
        to: result.email,
      });
      break;
    case "APPROVED":
      result = await prisma.application.update({
        data: {
          status: data.status,
        },
        where: { application_id: data.id },
      });

      ApplicationApprovedEmail({
        name: `${result.first_name} ${result.last_name}`,
        to: result.email,
      });
      break;
    case "REJECTED":
      result = await prisma.application.update({
        data: {
          status: data.status,
        },
        where: { application_id: data.id },
      });

      ApplicationRejectedEmail({
        name: `${result.first_name} ${result.last_name}`,
        to: result.email,
      });
      break;

    default:
      return null;
  }
}

export async function ApplicationRemarks(data: any) {
  return await prisma.application.update({
    data: {
      remarks: data.remarks,
    },
    where: {
      application_id: data.id,
    },
  });
}
