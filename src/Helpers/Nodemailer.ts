import nodemailer from "nodemailer";
import userModel from "@/Models/userModel";
import bcryptjs from "bcryptjs";

export const sendMail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await userModel.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType === "RESET") {
      await userModel.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.NODEMAILER_USER,
        pass: process.env.NODEMAILER_PASSWORD,
      },
    });

    const mailresponse = await transport.sendMail(
      {
        from: "kuljeetchaudhary9@gmail.com>",
        to: email,
        subject:
          emailType === "VERIFY" ? "verify your email" : "Reset your Password",
        html: `<p>Click <a href = "${process.env.DOMAIN}/verifyemail?Token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "Verify your email" : "Reset your password"}
         or copy paste the link  below in your browser; <br>${process.env.domain}/verifyemail?token=${hashedToken}
        </p>`,
      },
      (error, info) => {
        if (error) {
          return console.log(error);
        }
        console.log("Message sent: %s", info.messageId);
      },
    );
    return mailresponse;
  } catch (error: any) {
    throw new Error(error.meaasge);
  }
};
