import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendVerificationEmail = async (email: string, otp: string) => {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    // to: email,
    to: "delivered@resend.dev",
    subject: "Your Verification Code - Tech Store",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #eee; border-radius: 20px;">
        <h1 style="text-align: center; color: #0f172a;">
          TECH <span style="color: #10b981;">STORE</span>
        </h1>

        <h2 style="text-align: center; color: #1e293b;">
          Verify your email
        </h2>

        <p style="text-align: center; color: #64748b;">
          Use the 6-digit verification code below to complete your registration.
        </p>

        <div style="background: #f8fafc; padding: 25px; text-align: center; border-radius: 15px; margin: 30px 0;">
          <span style="font-family: monospace; font-size: 40px; font-weight: bold; color: #10b981; letter-spacing: 8px;">
            ${otp}
          </span>
        </div>

        <p style="text-align: center; color: #94a3b8; font-size: 14px;">
          This code will expire in 15 minutes.
        </p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const sendResetPasswordEmail = async (email: string, otp: string) => {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    // to: email,
    to: "delivered@resend.dev",
    subject: "Password Reset Code - Tech Store",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #eee; border-radius: 20px;">
        <h1 style="text-align: center; color: #0f172a;">
          TECH <span style="color: #10b981;">STORE</span>
        </h1>

        <h2 style="text-align: center; color: #1e293b;">
          Reset your password
        </h2>

        <p style="text-align: center; color: #64748b;">
          Use the 6-digit code below to reset your password.
        </p>

        <div style="background: #f8fafc; padding: 25px; text-align: center; border-radius: 15px; margin: 30px 0;">
          <span style="font-family: monospace; font-size: 40px; font-weight: bold; color: #10b981; letter-spacing: 8px;">
            ${otp}
          </span>
        </div>

        <p style="text-align: center; color: #94a3b8; font-size: 14px;">
          This code will expire in 15 minutes.
        </p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};