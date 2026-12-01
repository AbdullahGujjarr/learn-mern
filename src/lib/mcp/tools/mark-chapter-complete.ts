import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getChapter } from "@/lib/courses";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "mark_chapter_complete",
  title: "Mark chapter complete",
  description: "Mark a chapter as completed for the signed-in learner, unlocking the next chapter.",
  inputSchema: {
    courseSlug: z.string().describe("Course slug."),
    chapterId: z.string().describe("Chapter id to mark complete."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  handler: async ({ courseSlug, chapterId }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const found = getChapter(courseSlug, chapterId);
    if (!found) {
      return {
        content: [{ type: "text", text: `No chapter "${chapterId}" in course "${courseSlug}".` }],
        isError: true,
      };
    }
    const { error } = await supabaseForUser(ctx)
      .from("chapter_progress")
      .upsert(
        { user_id: ctx.getUserId(), course_id: courseSlug, chapter_id: chapterId },
        // DO NOTHING on conflict: the table has no UPDATE grant/policy.
        { onConflict: "user_id,course_id,chapter_id", ignoreDuplicates: true },
      );
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };

    const payload = {
      courseSlug,
      chapterId,
      completed: true,
      nextChapterId: found.next?.id ?? null,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(payload) }],
      structuredContent: payload,
    };
  },
});
