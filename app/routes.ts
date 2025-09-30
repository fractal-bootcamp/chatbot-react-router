import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    route("protected", 'routes/protected.tsx'),
    route("ai", "routes/ai.tsx"),
    layout("routes/chat-sidebar.tsx", [route("chat/:id", "routes/chat-with-id.tsx"), route("chat", "routes/chat.tsx"), index("routes/home.tsx")]),
    route("api/auth/*", "routes/api.auth.$.ts")] satisfies RouteConfig;