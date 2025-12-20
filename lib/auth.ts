import { PrismaClient } from "@prisma/client";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { getResetPasswordEmailHtml } from "./email-template";
import { FROM_EMAIL, resend } from "./resend";


const prisma = new PrismaClient();
export const auth = betterAuth({
    database: prismaAdapter( prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        sendResetPassword: async ({ user, url }) => {
            try {
                const emailHtml = getResetPasswordEmailHtml(
                    user.email,
                    url
                );

                const { data, error } = await resend.emails.send({
                    from: FROM_EMAIL,
                    to: user.email,
                    subject: "Reset Your Password",
                    html: emailHtml,
                });

                if (error) {
                    console.error("Error sending reset password email: ", error);
                    throw new Error("Failed to send reset password email");
                }

                console.log("Reset password email sent to: ", user.email);
                console.log("Email ID: ", data?.id);

                if (process.env.NODE_ENV !== "development") {
                    console.log("Reset URL: ", url);
                }

            } catch ( error ) {
                console.error("Unexpected error sending reset password email: ", error);
                throw new Error("Failed to send reset password email");
            }
        }
    }
});