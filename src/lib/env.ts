import { z } from "zod";

const envSchema = z.object({
    GOOGLE_CLIENT_ID: z.string().min(1, "GOOGLE_CLIENT_ID is required"),
    GOOGLE_CLIENT_SECRET: z.string().min(1, "GOOGLE_CLIENT_SECRET is required"),
    NEXTAUTH_URL: z.string().url("NEXTAUTH_URL must be a valid URL").min(1, "NEXTAUTH_URL is required"),
    NEXTAUTH_SECRET: z.string().min(1, "NEXTAUTH_SECRET is required"),
    WS_TICKET_SECRET: z.string().min(1, "WS_TICKET_SECRET is required"),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    NEXT_PUBLIC_API_CHART_URL: z.string().url("NEXT_PUBLIC_API_CHART_URL must be a valid URL").min(1, "NEXT_PUBLIC_API_CHART_URL is required"),
    NEXT_PUBLIC_SOCKET_CHART_URL: z.string().startsWith("wss://").or(z.string().startsWith("ws://")),
    NEXT_PUBLIC_API_BASE_URL: z.string().url().min(1, "NEXT_PUBLIC_API_BASE_URL is required"),
    NEXT_PUBLIC_WS_ORDER_URL: z.string().startsWith("wss://").or(z.string().startsWith("ws://")),
});

const _env = envSchema.safeParse({
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    WS_TICKET_SECRET: process.env.WS_TICKET_SECRET,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_API_CHART_URL: process.env.NEXT_PUBLIC_API_CHART_URL,
    NEXT_PUBLIC_SOCKET_CHART_URL: process.env.NEXT_PUBLIC_SOCKET_CHART_URL,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_WS_ORDER_URL: process.env.NEXT_PUBLIC_WS_ORDER_URL,

});

if (!_env.success) {
    console.error("❌ Invalid environment variables:", _env.error.format());
    throw new Error("Invalid environment variables");
}

export const env = _env.data;
declare global {
    namespace NodeJS {
        interface ProcessEnv extends z.infer<typeof envSchema> { }
    }
}
