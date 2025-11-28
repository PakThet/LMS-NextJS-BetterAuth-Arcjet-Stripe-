import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins";
import { resend } from "./resend";
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    socialProviders: { 
        github: { 
        clientId: env.GITHUB_CLIENT_ID, 
        clientSecret: env.GITHUB_CLIENT_SECRET, 
        }, 
    }, 
    plugins: [
        emailOTP({ 
            async sendVerificationOTP({ email, otp }) { 
                await resend.emails.send({
                    from: 'PakThetLMS <onboarding@resend.dev>',
                    to: [email],
                    subject: 'PakThetLMS verification OTP',
                    html: `<p>Your verification OTP is: <strong>${otp}</strong></p>`,
                });
            }, 
        }) 
    ]
});