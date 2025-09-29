import type { UIMessage } from "ai"

export type Chat = {
    id: string,
    userId: string,
    messages: UIMessage[]
}