import { Form, NavLink, Outlet, type LoaderFunctionArgs } from "react-router";
import { getUser } from "~/auth.server";
import type { Route } from "./+types/chat-sidebar";
import { listChats } from "~/db/db.server";
import { Button } from "~/components/ui/button";

export async function loader({ request }: LoaderFunctionArgs): Promise<{ chats: string[] }> {
    const userId = await getUser(request)
    const ids = userId ? (await listChats(userId)) : []
    return {
        chats: ids
    }
}

export default function ChatSidebar({ loaderData }: Route.ComponentProps) {
    return <div className="flex flex-row w-full h-full">
        <div className="max-w-[20%] flex flex-col gap-4 p-4 bg-gray-200">
            <Form method="post" action="chat">
                <Button className="text-xs" type="submit">Create Chat</Button>
            </Form>
            {
                loaderData.chats.map(id =>
                    <NavLink key={id} to={"/chat/" + id}>
                        <Button className="text-xs w-full">{id.substring(0, 8)}</Button>
                    </NavLink>)
            }
        </div>
        <Outlet />
    </div>
}