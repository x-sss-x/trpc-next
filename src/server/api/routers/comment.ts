import { createTRPCRouter, publicProcedure } from "../trpc";

export const commentRouter = createTRPCRouter({
	create: publicProcedure.query(() => {}),
});
