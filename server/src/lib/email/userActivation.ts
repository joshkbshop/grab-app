import useSES from "../helpers/useSES";

interface Props {
  name: string;
  token: string;
  to: string;
}

export async function UserActivationEmail({ to, name, token }: Props) {
  const activationLink = `http://localhost:3000/activate_account?token=${token}`;

  return useSES({
    source: "Asian Massage <raminjoshua05@gmail.com>",
    toAddress: [to],
    subject: "Activate your account",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Activate your account</title>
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
          <h1 style="text-align:center;">Activate your account</h1>

          <p style="font-size:15px; color:#444;">
            Hi ${name},<br><br>
            Thanks for signing up — we’re excited to have you.
          </p>

          <a
            href="${activationLink}"
            style="display:inline-block;background:#5B3721;color:#ffffff;
                   padding:12px 22px;border-radius:6px;font-weight:600;"
            target="_blank"
          >
            Activate account
          </a>

          <p style="font-size:13px; color:#666; margin-top:20px;">
            If the button doesn’t work, copy and paste this link:<br>
            <a href="${activationLink}" style="color:#1a73e8;">
              ${activationLink}
            </a>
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
