import useSES from "../helpers/useSES";

interface Props {
  name: string;
  to: string;
}

export async function ApplicationApprovedEmail({ to, name }: Props) {
  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Your Application Has Been Approved",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Application Approved</title>
</head>
<body style="background-color:#f4f6f8; font-family:Arial, sans-serif; padding:24px;">
  <center>
    <table width="600" style="background:#ffffff; border-radius:8px;">
      <tr>
        <td style="padding:24px;">
          <h1 style="text-align:center; color:#2e7d32;">Application Approved 🎉</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            We are pleased to inform you that your application has been <strong>approved</strong>.
            Congratulations and welcome to Asian Massage!
          </p>

          <p style="font-size:15px; color:#444;">
            Your therapist account has been successfully created.
            Our team will reach out shortly with further instructions regarding onboarding and scheduling.
          </p>

          <p style="font-size:13px; color:#666; margin-top:20px;">
            If you have any questions, feel free to reply to this email.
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
