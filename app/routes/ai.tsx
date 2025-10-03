import { createOpenAI } from "@ai-sdk/openai";
import type { Route } from "./+types/ai";
import { streamText, convertToModelMessages, type UIMessage, createIdGenerator } from "ai";
import { requireUser } from "~/auth.server";
import { saveChat } from "~/db/db.server";

const openai = createOpenAI({
    // Note: this is in my .env, but of course, I didn't upload that to Github
    apiKey: process.env.OPENAI_API_KEY
});

export async function action({ request }: Route.ActionArgs) {
    const userId = await requireUser(request)
    // `useChat` will POST JSON { messages: UIMessage[] }
    const { id, messages }: { id: string, messages: UIMessage[] } = await request.json();

    const result = streamText({
        model: openai("gpt-4.1-mini"),
        messages: convertToModelMessages(messages),
    });

    // returns SSE with the UI Message Stream protocol
    return result.toUIMessageStreamResponse({
        generateMessageId: createIdGenerator({
            prefix: 'msg',
            size: 16,
        }),
        onFinish: (data) => {
            saveChat({
                id: id,
                userId: userId,
                messages: [...messages, ...data.messages]
            })
        }
    });
}