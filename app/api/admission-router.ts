import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { admissionRequests } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export const admissionRequestSchema = z.object({
  program: z.string().min(1),
  instituteId: z.string().optional(),
  fullName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  educationLevel: z.string().min(1),
  message: z.string().optional(),
});

export const admissionRouter = createRouter({
  create: publicQuery
    .input(admissionRequestSchema)
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const userId = ctx.user?.id;

      await db.insert(admissionRequests).values({
        userId: userId ?? null,
        program: input.program,
        instituteId: input.instituteId ?? null,
        fullName: input.fullName,
        email: input.email,
        phone: input.phone ?? "",
        educationLevel: input.educationLevel,
        message: input.message ?? "",
      });

      return { success: true };
    }),

  list: publicQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user?.id;
    if (!userId) return [];

    return db
      .select()
      .from(admissionRequests)
      .where(eq(admissionRequests.userId, userId))
      .orderBy(desc(admissionRequests.createdAt));
  }),
});
