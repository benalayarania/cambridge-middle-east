/** Mounts the assistant API inside `npm run dev`, so one command still starts everything (no second terminal). */
import { loadEnv, type Plugin } from "vite";

export function chatApi(): Plugin {
  return {
    name: "cme-chat-api",
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, ""); // .env, .env.local, real environment
      for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v;
      let cached: { mod: unknown; handle: (req: any, res: any) => Promise<boolean> } | null = null;
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/chat")) return next();
        try {
          const mod: any = await server.ssrLoadModule("/server/handler.ts");
          if (!cached || cached.mod !== mod) cached = { mod, handle: mod.createChatHandler({ env: process.env }) };
          if (!(await cached.handle(req, res))) next();
        } catch (e) {
          server.config.logger.error(`[chat-api] ${(e as Error).message}`);
          res.statusCode = 500;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ error: "server_error", message: "Assistant unavailable." }));
        }
      });
    },
  };
}
