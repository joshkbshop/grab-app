import useSES from "../helpers/useSES";

interface Props {
  name: string;
  to: string;
}

export async function ApplicationReceivedEmail({ to, name }: Props) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Application Received",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Application Received</title>
  <style>
    body { margin:0; padding:0; }
    table { border-collapse:collapse; }
    img { display:block; border:0; }
    a { text-decoration:none; }
  </style>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
  <center>
    <table width="600" style="background:#ffffff; border-radius:8px;">
      <tr>
        <td style="padding:24px;">
          <h1 style="text-align:center;">Application Received</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            Thank you for reaching out. This is to confirm that your email and application
            have already been successfully sent and received by our team.
          </p>

          <p style="font-size:15px; color:#444;">
            Our Human Resources team will carefully review your submission.
            Once the review is complete, we will contact you regarding the next steps.
          </p>

          <p style="font-size:13px; color:#666; margin-top:20px;">
            Please allow us some time to complete the review process.
            We appreciate your patience.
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
