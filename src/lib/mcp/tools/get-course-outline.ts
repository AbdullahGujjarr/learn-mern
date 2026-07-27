import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getCourse } from "@/lib/courses";

export default defineTool({
  name: "get_course_outline",
  title: "Get course outline",
  description: "Get one course and the ordered list of its chapters (id, title, kind, minutes, summary).",
  inputSchema: { slug: z.string().describe("Course slug, e.g. from list_courses.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const course = getCourse(slug);
    if (!course) {
      return { content: [{ type: "text", text: `No course with slug "${slug}".` }], isError: true };
    }
    const outline = {
      slug: course.slug,
      title: course.title,
      tagline: course.tagline,
      level: course.level,
      hours: course.hours,
      stack: course.stack,
      outcomes: course.outcomes,
      chapters: course.chapters.map((ch, i) => ({
        order: i + 1,
        id: ch.id,
        title: ch.title,
        kind: ch.kind,
        minutes: ch.minutes,
        summary: ch.summary,
      })),
    };
    return {
      content: [{ type: "text", text: JSON.stringify(outline, null, 2) }],
      structuredContent: outline,
    };
  },
});
