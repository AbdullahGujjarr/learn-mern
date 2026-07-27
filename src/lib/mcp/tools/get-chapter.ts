import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getChapter } from "@/lib/courses";

export default defineTool({
  name: "get_chapter",
  title: "Get chapter content",
  description: "Get the full teaching content blocks of one chapter (prose, code, files, commands, callouts).",
  inputSchema: {
    courseSlug: z.string().describe("Course slug."),
    chapterId: z.string().describe("Chapter id from get_course_outline."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ courseSlug, chapterId }) => {
    const found = getChapter(courseSlug, chapterId);
    if (!found) {
      return {
        content: [{ type: "text", text: `No chapter "${chapterId}" in course "${courseSlug}".` }],
        isError: true,
      };
    }
    const payload = {
      courseSlug,
      courseTitle: found.course.title,
      position: found.index + 1,
      totalChapters: found.course.chapters.length,
      chapter: found.chapter,
      prevChapterId: found.prev?.id ?? null,
      nextChapterId: found.next?.id ?? null,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload as unknown as Record<string, unknown>,
    };
  },
});

