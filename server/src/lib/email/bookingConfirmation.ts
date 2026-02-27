import useSES from "../helpers/useSES";
import { format } from "date-fns";
interface BookingProps {
  to: string;
  name: string;
  booking: {
    booking_id: string;
    service_name: string;
    duration: number;
    amount: number;
    schedule_start_time: string;
    schedule_end_time: string;
    branch_name: string;
    type: string;
    status: string;
  };
}

export async function BookingConfirmationEmail({
  to,
  name,
  booking,
}: BookingProps) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Booking Confirmation",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Booking Confirmation</title>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
  <center>
    <table width="600" style="background:#ffffff; border-radius:8px;">
      <tr>
        <td style="padding:24px;">
          <h1 style="text-align:center; color:#2e7d32;">Booking Confirmation ✅</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            Thank you for booking with us! Here are the details of your upcoming appointment:
          </p>

          <table style="width:100%; font-size:15px; color:#444; margin-top:10px; border-collapse:collapse;">
            <tr>
              <td style="padding:4px 0;"><strong>Service:</strong></td>
              <td style="padding:4px 0;">${booking.service_name}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Duration:</strong></td>
              <td style="padding:4px 0;">${booking.duration} minutes</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Price:</strong></td>
              <td style="padding:4px 0;">₱${booking.amount}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Date & Time:</strong></td>
              <td style="padding:4px 0;">${booking.schedule_start_time} to ${booking.schedule_end_time}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Branch:</strong></td>
              <td style="padding:4px 0;">${booking.branch_name}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Booking ID:</strong></td>
              <td style="padding:4px 0;">${booking.booking_id}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Booking Type:</strong></td>
              <td style="padding:4px 0;">${booking.type}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;"><strong>Status:</strong></td>
              <td style="padding:4px 0;">${booking.status}</td>
            </tr>
          </table>

          <p style="font-size:15px; color:#444; margin-top:20px;">
            We look forward to welcoming you. If you need to make any changes to your booking, please contact us at <strong>[Contact Info]</strong>.
          </p>

          <p style="font-size:13px; color:#999; margin-top:30px;">
            © 2025 Asian Massage. All rights reserved.
          </p>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>`,
  });
}

export async function BookingCancelledEmail({
  to,
  name,
  booking,
}: BookingProps) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Booking Cancelled",
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Booking Cancelled</title>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
<center>
<table width="600" style="background:#ffffff; border-radius:8px;">
<tr>
<td style="padding:24px;">
<h1 style="text-align:center; color:#e53935;">Booking Cancelled ❌</h1>
<p style="font-size:15px; color:#444;">Hi ${name},<br><br>We regret to inform you that your booking has been <strong>cancelled</strong>. Here are the details:</p>

<table style="width:100%; font-size:15px; color:#444; margin-top:10px; border-collapse:collapse;">
<tr><td style="padding:4px 0;"><strong>Service:</strong></td><td>${booking.service_name}</td></tr>
<tr><td style="padding:4px 0;"><strong>Duration:</strong></td><td>${booking.duration} minutes</td></tr>
<tr><td style="padding:4px 0;"><strong>Price:</strong></td><td>₱${booking.amount}</td></tr>
<tr><td style="padding:4px 0;"><strong>Date & Time:</strong></td><td>${booking.schedule_start_time} to ${booking.schedule_end_time}</td></tr>
<tr><td style="padding:4px 0;"><strong>Branch:</strong></td><td>${booking.branch_name}</td></tr>
<tr><td style="padding:4px 0;"><strong>Booking ID:</strong></td><td>${booking.booking_id}</td></tr>
<tr><td style="padding:4px 0;"><strong>Booking Type:</strong></td><td>${booking.type}</td></tr>
<tr><td style="padding:4px 0;"><strong>Status:</strong></td><td>${booking.status}</td></tr>
</table>

<p style="font-size:15px; color:#444; margin-top:20px;">If you have any questions or would like to reschedule, contact us at <strong>[Contact Info]</strong>.</p>
<p style="font-size:13px; color:#999; margin-top:30px;">© 2025 Asian Massage. All rights reserved.</p>
</td>
</tr>
</table>
</center>
</body>
</html>`,
  });
}

export async function BookingConfirmedEmail({
  to,
  name,
  booking,
}: BookingProps) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Booking is Confirmed",
    html: `<!doctype html>
        <html lang="en">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width,initial-scale=1">
            <title>Booking Confirmed</title>
        </head>
        <body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
            <center>
            <table width="600" style="background:#ffffff; border-radius:8px;">
                <tr>
                <td style="padding:24px;">
                    <h1 style="text-align:center; color:#2e7d32;">Booking Confirmed 🎉</h1>
                    <p style="font-size:15px; color:#444;">Hi ${name},<br><br>Your booking has been <strong>confirmed</strong>. Here are the details:</p>

                    <table style="width:100%; font-size:15px; color:#444; margin-top:10px; border-collapse:collapse;">
                        <tr>
                            <td style="padding:4px 0;"><strong>Service:</strong></td><td>${booking.service_name}</td>
                        </tr>
                        <tr>
                            <td style="padding:4px 0;"><strong>Duration:</strong></td><td>${booking.duration} minutes</td>
                        </tr>
                        <tr>
                            <td style="padding:4px 0;"><strong>Price:</strong></td><td>₱${booking.amount}</td>
                        </tr>
                        <tr>
                        <td style="padding:4px 0;"><strong>Date & Time:</strong></td><td>${booking.schedule_start_time} to ${booking.schedule_end_time}</td></tr>
                        <tr>
                        <td style="padding:4px 0;"><strong>Branch:</strong></td><td>${booking.branch_name}</td></tr>
                        <tr>
                        <td style="padding:4px 0;"><strong>Booking ID:</strong></td><td>${booking.booking_id}</td></tr>
                        <tr>
                        <td style="padding:4px 0;"><strong>Booking Type:</strong></td><td>${booking.type}</td></tr>
                        <tr>
                        <td style="padding:4px 0;"><strong>Status:</strong></td><td>${booking.status}</td></tr>
                    </table>

                    <p style="font-size:15px; color:#444; margin-top:20px;">We look forward to welcoming you! If you need any assistance, contact us at <strong>[Contact Info]</strong>.</p>
                    <p style="font-size:13px; color:#999; margin-top:30px;">© 2025 Asian Massage. All rights reserved.</p>
                </td>
                </tr>
            </table>
            </center>
        </body>
        </html>`,
  });
}
export async function BookingAssignedEmail({
  to,
  name,
  booking,
}: BookingProps) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Booking Has Been Assigned",
    html: `<!doctype html>
        <html lang="en">
        <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Booking Assigned</title>
        </head>
            <body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
                <center>
                <table width="600" style="background:#ffffff; border-radius:8px;">
                <tr>
                    <td style="padding:24px;">
                    <h1 style="text-align:center; color:#1e88e5;">Booking Assigned 🟢</h1>
                    <p style="font-size:15px; color:#444;">Hi ${name},<br><br>Your booking has been <strong>assigned</strong>. Here are the details:</p>

                    <table style="width:100%; font-size:15px; color:#444; margin-top:10px; border-collapse:collapse;">
                        <tr><td style="padding:4px 0;"><strong>Service:</strong></td><td>${booking.service_name}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Duration:</strong></td><td>${booking.duration} minutes</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Price:</strong></td><td>₱${booking.amount}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Date & Time:</strong></td><td>${booking.schedule_start_time} to ${booking.schedule_end_time}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Branch:</strong></td><td>${booking.branch_name}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Booking ID:</strong></td><td>${booking.booking_id}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Booking Type:</strong></td><td>${booking.type}</td></tr>
                        <tr><td style="padding:4px 0;"><strong>Status:</strong></td><td>${booking.status}</td></tr>
                    </table>

                    <p style="font-size:15px; color:#444; margin-top:20px;">If you have any questions or need to make changes, contact us at <strong>[Contact Info]</strong>.</p>
                    <p style="font-size:13px; color:#999; margin-top:30px;">© 2025 Asian Massage. All rights reserved.</p>
                    </td>
                </tr>
                </table>
                </center>
            </body>
        </html>`,
  });
}

interface CompletedBookingProps {
  to: string;
  name: string;
  booking: {
    booking_id: string;
    branch_name: string;
    schedule_start_time: string;
    schedule_end_time: string;
    type: string;
    status: string;
    items: {
      DurationPrice: {
        duration: number;
        price: number;
        service: { name: string };
      };
      add_ons?: { name: string; price: number }[];
    }[];
  };
}

export async function BookingCompletedEmail({
  to,
  name,
  booking,
}: CompletedBookingProps) {
  const formatCurrency = (amount: number) => `₱${amount.toFixed(2)}`;

  let totalAmount = booking.items.reduce((sum, item) => {
    const addOnsTotal = item.add_ons?.reduce((a, b) => a + b.price, 0) || 0;
    return sum + item.DurationPrice.price + addOnsTotal;
  }, 0);

  if (booking.type === "home-service") {
    totalAmount += 100;
  }

  const itemsHtml = booking.items
    .map(
      (item) => `
    <tr style="border-bottom:1px solid #eee;">
      <td style="padding:8px;">${item.DurationPrice.service.name}</td>
      <td style="padding:8px; text-align:center;">${
        item.DurationPrice.price
      } min</td>
      <td style="padding:8px; text-align:right;">${formatCurrency(
        item.DurationPrice.price
      )}</td>
    </tr>
    ${
      item.add_ons
        ?.map(
          (addon) => `
        <tr>
          <td style="padding:4px 8px 4px 24px; font-size:14px; color:#666;">+ ${
            addon.name
          }</td>
          <td style="padding:4px 8px; text-align:center;"></td>
          <td style="padding:4px 8px; text-align:right;">${formatCurrency(
            addon.price
          )}</td>
        </tr>
      `
        )
        .join("") || ""
    }
  `
    )
    .join("");

  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Appointment is Completed – Invoice Included",
    html: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Booking Completed</title></head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
<center>
<table width="600" style="background:#ffffff; border-radius:8px;">
<tr><td style="padding:24px;">
<h1 style="text-align:center; color:#2e7d32;">Appointment Completed</h1>
<p style="font-size:15px; color:#444;">
Hi ${name},<br><br>
Your appointment has been successfully completed. Below is your invoice:
</p>

<table style="width:100%; border-collapse:collapse; font-size:15px; color:#444; margin-top:10px;">
  <thead>
    <tr style="border-bottom:2px solid #2e7d32;">
      <th style="text-align:left; padding:8px;">Service / Add-ons</th>
      <th style="text-align:center; padding:8px;">Duration</th>
      <th style="text-align:right; padding:8px;">Price</th>
    </tr>
  </thead>
  <tbody>
    ${itemsHtml}
  </tbody>
  <tfoot>
    <tr style="border-top:2px solid #2e7d32;">
      <td colspan="2" style="padding:8px; text-align:right; font-weight:bold;">Total:</td>
      <td style="padding:8px; text-align:right; font-weight:bold;">${formatCurrency(
        totalAmount
      )}</td>
    </tr>
  </tfoot>
</table>

<p style="font-size:15px; color:#444; margin-top:20px;">
Branch: ${booking.branch_name}<br>
Date & Time: ${format(
      booking.schedule_start_time,
      "MMMM dd, yyyy hh:mm a"
    )} to ${format(booking.schedule_end_time, "MMMM dd, yyyy hh:mm a")}<br>
Booking Type: ${booking.type.replaceAll("-", " ").toUpperCase()}<br>
Booking ID: ${booking.booking_id}<br>
Status: ${booking.status}
</p>

<p style="font-size:15px; color:#444; margin-top:20px;">
Thank you for choosing Asian Massage! We hope you had a relaxing experience. For inquiries, please contact us at <strong>[Contact Info]</strong>.
</p>

<p style="font-size:13px; color:#999; margin-top:30px;">
© 2025 Asian Massage. All rights reserved.
</p>
</td></tr>
</table>
</center>
</body>
</html>`,
  });
}

export async function BookingInvoiceEmail({
  to,
  name,
  booking,
  paymentUrl,
}: CompletedBookingProps & { paymentUrl: string }) {
  const formatCurrency = (amount: number) => `₱${amount.toFixed(2)}`;

  let totalAmount = booking.items.reduce((sum, item) => {
    const addOnsTotal = item.add_ons?.reduce((a, b) => a + b.price, 0) || 0;
    return sum + item.DurationPrice.price + addOnsTotal;
  }, 0);

  if (booking.type === "home-service") {
    totalAmount += 100;
  }

  const itemsHtml = booking.items
    .map(
      (item) => `
    <tr style="border-bottom:1px solid #eee;">
      <td style="padding:8px;">${item.DurationPrice.service.name}</td>
      <td style="padding:8px; text-align:center;">
        ${item.DurationPrice.duration} min
      </td>
      <td style="padding:8px; text-align:right;">
        ${formatCurrency(item.DurationPrice.price)}
      </td>
    </tr>
    ${
      item.add_ons
        ?.map(
          (addon) => `
        <tr>
          <td style="padding:4px 8px 4px 24px; font-size:14px; color:#666;">
            + ${addon.name}
          </td>
          <td></td>
          <td style="padding:4px 8px; text-align:right;">
            ${formatCurrency(addon.price)}
          </td>
        </tr>
      `
        )
        .join("") || ""
    }
  `
    )
    .join("");

  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Invoice Available – Payment Required",
    html: `<!doctype html>
        <html lang="en">
          <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width,initial-scale=1">
          <title>Invoice</title>
          </head>

          <body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
            <center>
            <table width="600" style="background:#ffffff; border-radius:8px;">
            <tr>
            <td style="padding:24px;">

            <h1 style="text-align:center; color:#2e7d32;">
            Your Invoice is Ready
            </h1>

            <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            Thank you for your recent visit to <strong>Asian Massage</strong>.
            Please find your invoice below and complete your payment using the link provided.
            </p>

            <table style="width:100%; border-collapse:collapse; font-size:15px; color:#444; margin-top:10px;">
            <thead>
            <tr style="border-bottom:2px solid #2e7d32;">
            <th style="text-align:left; padding:8px;">Service / Add-ons</th>
            <th style="text-align:center; padding:8px;">Duration</th>
            <th style="text-align:right; padding:8px;">Amount</th>
            </tr>
            </thead>

            <tbody>
            ${itemsHtml}
            </tbody>

            <tfoot>
            <tr style="border-top:2px solid #2e7d32;">
            <td colspan="2" style="padding:8px; text-align:right; font-weight:bold;">
            Total Amount Due:
            </td>
            <td style="padding:8px; text-align:right; font-weight:bold;">
            ${formatCurrency(totalAmount)}
            </td>
            </tr>
            </tfoot>
            </table>

            <div style="text-align:center; margin:30px 0;">
              <a href="${paymentUrl}"
                style="
                  background:#2e7d32;
                  color:#ffffff;
                  padding:16px 32px;
                  text-decoration:none;
                  border-radius:6px;
                  font-size:16px;
                  font-weight:bold;
                  display:inline-block;
                ">
                Pay Invoice
              </a>
            </div>

            <p style="font-size:14px; color:#666;">
            Booking ID: ${booking.booking_id}<br>
            Branch: ${booking.branch_name}<br>
            Booking Type: ${booking.type.replaceAll("-", " ").toUpperCase()}<br>
            Payment Status: <strong style="color:#d32f2f;">UNPAID</strong>
            </p>

            <p style="font-size:14px; color:#666; margin-top:20px;">
            If you have already made the payment, you may disregard this email.
            </p>

            <p style="font-size:13px; color:#999; margin-top:30px;">
            © 2025 Asian Massage. All rights reserved.
            </p>

            </td>
            </tr>
            </table>
            </center>
          </body>
        </html>`,
  });
}

export async function BookingPaidEmail({
  to,
  name,
  booking,
}: CompletedBookingProps) {
  const formatCurrency = (amount: number) => `₱${amount.toFixed(2)}`;

  let totalAmount = booking.items.reduce((sum, item) => {
    const addOnsTotal = item.add_ons?.reduce((a, b) => a + b.price, 0) || 0;
    return sum + item.DurationPrice.price + addOnsTotal;
  }, 0);

  if (booking.type === "home-service") {
    totalAmount += 100;
  }

  const itemsHtml = booking.items
    .map(
      (item) => `
    <tr style="border-bottom:1px solid #eee;">
      <td style="padding:8px;">${item.DurationPrice.service.name}</td>
      <td style="padding:8px; text-align:center;">${
        item.DurationPrice.duration
      } min</td>
      <td style="padding:8px; text-align:right;">${formatCurrency(
        item.DurationPrice.price
      )}</td>
    </tr>
    ${
      item.add_ons
        ?.map(
          (addon) => `
        <tr>
          <td style="padding:4px 8px 4px 24px; font-size:14px; color:#666;">
            + ${addon.name}
          </td>
          <td></td>
          <td style="padding:4px 8px; text-align:right;">
            ${formatCurrency(addon.price)}
          </td>
        </tr>
      `
        )
        .join("") || ""
    }
  `
    )
    .join("");

  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Payment Received – Official Receipt",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Payment Received</title>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
<center>
<table width="600" style="background:#ffffff; border-radius:8px;">
<tr>
<td style="padding:24px;">

<h1 style="text-align:center; color:#2e7d32;">Payment Successful</h1>

<p style="font-size:15px; color:#444;">
Hi ${name},<br><br>
We have successfully received your payment. This email serves as your official receipt.
</p>

<table style="width:100%; border-collapse:collapse; font-size:15px; color:#444; margin-top:10px;">
  <thead>
    <tr style="border-bottom:2px solid #2e7d32;">
      <th style="text-align:left; padding:8px;">Service / Add-ons</th>
      <th style="text-align:center; padding:8px;">Duration</th>
      <th style="text-align:right; padding:8px;">Amount</th>
    </tr>
  </thead>
  <tbody>
    ${itemsHtml}
  </tbody>
  <tfoot>
    <tr style="border-top:2px solid #2e7d32;">
      <td colspan="2" style="padding:8px; text-align:right; font-weight:bold;">
        Total Amount Paid:
      </td>
      <td style="padding:8px; text-align:right; font-weight:bold;">
        ${formatCurrency(totalAmount)}
      </td>
    </tr>
  </tfoot>
</table>

<p style="font-size:15px; color:#444; margin-top:20px;">
<strong>Booking Details</strong><br>
Branch: ${booking.branch_name}<br>
Date & Time: ${format(
      booking.schedule_start_time,
      "MMMM dd, yyyy hh:mm a"
    )} to ${format(booking.schedule_end_time, "MMMM dd, yyyy hh:mm a")}<br>
Booking Type: ${booking.type.replaceAll("-", " ").toUpperCase()}<br>
Booking ID: ${booking.booking_id}<br>
Payment Status: <strong style="color:#2e7d32;">PAID</strong>
</p>

<p style="font-size:15px; color:#444; margin-top:20px;">
Thank you for your payment and for choosing Asian Massage.  
We truly appreciate your trust and hope to serve you again soon.
</p>

<p style="font-size:13px; color:#999; margin-top:30px;">
© 2025 Asian Massage. All rights reserved.
</p>

</td>
</tr>
</table>
</center>
</body>
</html>`,
  });
}
