import { defineTool } from "@lovable.dev/mcp-js";
import { courses } from "@/lib/courses";

export default defineTool({
  name: "list_courses",
  title: "List courses",
  description: "List every BuilderPath course with its slug, level, stack and chapter count.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const rows = courses.map((c) => ({
      slug: c.slug,
      title: c.title,
      tagline: c.tagline,
      level: c.level,
      hours: c.hours,
      stack: c.stack,
      outcomes: c.outcomes,
      chapterCount: c.chapters.length,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(rows, null, 2) }],
      structuredContent: { courses: rows },
    };
  },
});
