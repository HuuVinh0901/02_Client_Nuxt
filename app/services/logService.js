import axios from "../plugins/axios";

export const getActivityLog = async (page = 1) => {
  return await axios.get("/logs", {
    params: { page },
  });
};
