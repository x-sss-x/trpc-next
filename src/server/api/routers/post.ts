import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { posts } from "~/server/db/schema";

export const postRouter = createTRPCRouter({
	hello: publicProcedure
		.input(z.object({ text: z.string() }))
		.query(({ input }) => {
			return {
				greeting: `Hello ${input.text}`,
			};
		}),

	create: publicProcedure
		.input(z.object({ name: z.string().min(1) }))
		.mutation(async ({ ctx, input }) => {
			await ctx.db.insert(posts).values({
				name: input.name,
			});
		}),

	getLatest: publicProcedure.query(async ({ ctx }) => {
		const post = await ctx.db.query.posts.findFirst({
			orderBy: (posts, { desc }) => [desc(posts.createdAt)],
		});

		return post ?? null;
	}),

	list: publicProcedure.query(({ ctx }) => {
		return ctx.db.query.posts.findMany();
	}),

	getById: publicProcedure
		.input(z.object({ id: z.number() }))
		.query(async ({ ctx, input }) => {
			const post = await ctx.db.query.posts.findFirst({
				where: eq(posts.id, input.id),
			});

			if (!post)
				throw new TRPCError({
					code: "NOT_FOUND",
					message: "Post not exists for the given id !",
				});

			return post;
		}),

	delete: publicProcedure
		.input(z.object({ id: z.number() }))
		.mutation(({ ctx, input }) => {
			return ctx.db.delete(posts).where(eq(posts.id, input.id));
		}),
});
