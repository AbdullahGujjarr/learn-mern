import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth-context";

export function useCourseProgress(courseId: string | undefined) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["progress", courseId, user?.id],
    enabled: !!user && !!courseId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("chapter_progress")
        .select("chapter_id, completed_at")
        .eq("course_id", courseId!)
        .eq("user_id", user!.id);
      if (error) throw error;
      return new Set((data ?? []).map((r) => r.chapter_id));
    },
  });
}

export function useAllProgress() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["progress-all", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("chapter_progress")
        .select("course_id, chapter_id")
        .eq("user_id", user!.id);
      if (error) throw error;
      const map: Record<string, Set<string>> = {};
      for (const row of data ?? []) {
        (map[row.course_id] ||= new Set()).add(row.chapter_id);
      }
      return map;
    },
  });
}

export function useMarkComplete() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, chapterId }: { courseId: string; chapterId: string }) => {
      if (!user) throw new Error("Not signed in");
      // ignoreDuplicates => ON CONFLICT DO NOTHING. A plain upsert is
      // ON CONFLICT DO UPDATE, which needs UPDATE privilege + an UPDATE RLS policy;
      // chapter_progress only grants SELECT/INSERT/DELETE, so it was rejected.
      const { error } = await supabase
        .from("chapter_progress")
        .upsert(
          { user_id: user.id, course_id: courseId, chapter_id: chapterId },
          { onConflict: "user_id,course_id,chapter_id", ignoreDuplicates: true },
        );
      if (error) throw error;
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ["progress", vars.courseId, user?.id] });
      qc.invalidateQueries({ queryKey: ["progress-all", user?.id] });
    },
  });
}
