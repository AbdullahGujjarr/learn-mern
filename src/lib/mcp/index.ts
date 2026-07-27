import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listCourses from "./tools/list-courses";
import getCourseOutline from "./tools/get-course-outline";
import getChapter from "./tools/get-chapter";
import getMyProgress from "./tools/get-my-progress";
import markChapterComplete from "./tools/mark-chapter-complete";

// Direct Supabase host is required for the OAuth issuer (the published proxy URL
// would fail RFC 8414 issuer matching). Vite inlines this literal at build time.
const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "builderpath-mcp",
  title: "BuilderPath MCP",
  version: "0.1.0",
  instructions:
    "Tools for BuilderPath, a platform that teaches development by building complete real-world projects. Use list_courses and get_course_outline to explore courses, get_chapter to read a chapter's full teaching content, get_my_progress to see what the signed-in learner has finished, and mark_chapter_complete to record progress.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listCourses, getCourseOutline, getChapter, getMyProgress, markChapterComplete],
});
