import { createOpenAI } from "@ai-sdk/openai";
import type { Route } from "./+types/ai";
import { streamText, convertToModelMessages, type UIMessage } from "ai";

const openai = createOpenAI({
    // Note: this is in my .env, but of course, I didn't upload that to Github
    apiKey: process.env.OPENAI_API_KEY
});

export async function action({ request }: Route.ActionArgs) {
    // `useChat` will POST JSON { messages: UIMessage[] }
    const { messages }: { messages: UIMessage[] } = await request.json();

    const result = streamText({
        model: openai("gpt-4.1-mini"),
        messages: convertToModelMessages(messages),
    });

    // returns SSE with the UI Message Stream protocol
    return result.toUIMessageStreamResponse();
}