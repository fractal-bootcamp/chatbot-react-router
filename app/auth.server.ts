import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db/db";
import * as schema from '~/db/auth-schema'
import { redirect } from "react-router";

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: drizzleAdapter(db, {
        provider: "pg", // or "pg" or "mysql"
        schema: schema,
    }),
})

export async function requireUser(request: Request): Promise<string> {
    const session = await auth.api.getSession({ headers: request.headers })
    if (!session) {
        throw redirect("/")
    } else {
        return session.user.id
    }
}