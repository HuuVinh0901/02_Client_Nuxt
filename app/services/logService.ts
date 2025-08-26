import type { ActivityLog, ActivityLogResponse } from "@/types/activityLog";

// Lấy danh sách activity log (có phân trang)
export const getActivityLog = async (
  page = 1
): Promise<ActivityLogResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/logs", {
    params: { page },
  });
  return res.data;
};
