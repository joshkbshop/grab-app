import useSES from "../helpers/useSES";

interface Props {
  name: string;
  to: string;
}

export async function ApplicationRejectedEmail({ to, name }: Props) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Application Status Update",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Application Update</title>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
  <center>
    <table width="600" style="background:#ffffff; border-radius:8px;">
      <tr>
        <td style="padding:24px;">
          <h1 style="text-align:center; color:#c62828;">Application Update</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            Thank you for taking the time to apply at Asian Massage.
          </p>

          <p style="font-size:15px; color:#444;">
            After careful consideration, we regret to inform you that we will not be moving forward
            with your application at this time.
          </p>

          <p style="font-size:13px; color:#666; margin-top:20px;">
            This decision does not reflect your potential, and we encourage you to apply again
            in the future should another opportunity arise.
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
