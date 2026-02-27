import useSES from "../helpers/useSES";

interface Props {
  name: string;
  to: string;
}

export async function ApplicationReviewedEmail({ to, name }: Props) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Application Is Under Review",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Application Under Review</title>
  <style>
    body { margin:0; padding:0; }
    table { border-collapse:collapse; }
  </style>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
  <center>
    <table width="600" style="background:#ffffff; border-radius:8px;">
      <tr>
        <td style="padding:24px;">
          <h1 style="text-align:center;">Application Under Review</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            We would like to inform you that your application has been successfully reviewed
            and is currently under evaluation by our team.
          </p>

          <p style="font-size:15px; color:#444;">
            Please allow us some time as we carefully assess your qualifications.
            You will receive another update once a decision has been made.
          </p>

          <p style="font-size:13px; color:#666; margin-top:20px;">
            Thank you for your patience and interest in joining our team.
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
