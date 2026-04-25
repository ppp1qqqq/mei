import { authRouter } from "./auth-router";
import { admissionRouter } from "./admission-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  admission: admissionRouter,
});

export type AppRouter = typeof appRouter;
