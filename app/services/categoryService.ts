export const getAllCategory = async () => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/categories");
  return res.data;
};

export const getAttributesByCategory = async (id: string | number) => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get(`/categories/${id}/attributes`);
  return res.data;
};
