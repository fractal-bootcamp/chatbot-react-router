import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db/db.server";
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

export async function getUser(request: Request): Promise<string | undefined> {
    return (await auth.api.getSession({ headers: request.headers }))?.user.id
}

export async function requireUser(request: Request): Promise<string> {
    const user = await getUser(request)
    if (!user) {
        throw redirect("/")
    } else {
        return user
    }
}