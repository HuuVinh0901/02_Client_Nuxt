import type { Product, ProductResponse } from "@/types/product";

export const getProducts = async (params?: Record<string, any>): Promise<ProductResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/products", { params });
  console.log(res.data.result)
  return res.data.result;
};

export const getProductDetails = async (uuid: string): Promise<Product> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get(`/products/${uuid}`);
  return res.data.result;
};

export const createProduct = async (data: FormData): Promise<Product> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post("/products", data);
  return res.data.result;
};

export const updateProduct = async (uuid: string, data: FormData): Promise<Product> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post(`/products/${uuid}`, data);
  return res.data.result;
};

export const deleteProduct = async (uuid: string): Promise<void> => {
  const { $axios } = useNuxtApp();
  await $axios.delete(`/products/${uuid}`);
};

export const getTopSellingProducts = async (params?: Record<string, any>): Promise<Product[]> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/top-selling-products", { params });
  console.log("Service",res.data.result)
  return res.data.result;
};

export const getLeastSellingProducts = async (params?: Record<string, any>): Promise<Product[]> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/least-selling-products", { params });
  return res.data.result;
};
