import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("protected", 'routes/protected.tsx'),
    route("ai", "routes/ai.tsx"),
    route("chat", "routes/chat.tsx"),
    route("api/auth/*", "routes/api.auth.$.ts")] satisfies RouteConfig;
