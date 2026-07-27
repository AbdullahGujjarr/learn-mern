import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { courses } from "@/lib/courses";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_my_progress",
  title: "Get my progress",
  description: "List the chapters the signed-in learner has completed, optionally filtered to one course.",
  inputSchema: {
    courseSlug: z.string().optional().describe("Optional course slug to filter by."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ courseSlug }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    let query = supabaseForUser(ctx)
      .from("chapter_progress")
      .select("course_id, chapter_id, completed_at")
      .eq("user_id", ctx.getUserId());
    if (courseSlug) query = query.eq("course_id", courseSlug);

    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };

    const done = data ?? [];
    const summary = courses
      .filter((c) => !courseSlug || c.slug === courseSlug)
      .map((c) => {
        const completed = done.filter((r) => r.course_id === c.slug).map((r) => r.chapter_id);
        return {
          courseSlug: c.slug,
          title: c.title,
          completedChapters: completed,
          completedCount: completed.length,
          totalChapters: c.chapters.length,
          nextChapterId: c.chapters.find((ch) => !completed.includes(ch.id))?.id ?? null,
        };
      });

    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
      structuredContent: { progress: summary },
    };
  },
});
