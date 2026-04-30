import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./prisma";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    user: {
        additionalFields: {
            lastMarkedAllReadAt: {
                type: "date",
                required: false,
                defaultValue: new Date(),
            },
        },
    },
    emailAndPassword: {
        enabled: true
    },
    plugins: [nextCookies()]
});