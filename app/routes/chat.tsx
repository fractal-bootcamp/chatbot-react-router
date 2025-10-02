import { redirect, type ActionFunctionArgs } from "react-router"
import { requireUser } from "~/auth.server"
import { saveChat } from "~/db/db.server"

// POST /chat will create a new chat
export async function action({ request }: ActionFunctionArgs) {
    const userId = await requireUser(request)
    const chat = {
        id: crypto.randomUUID(),
        userId: userId,
        messages: []
    }
    await saveChat(chat)
    throw redirect("/chat/" + chat.id)
}