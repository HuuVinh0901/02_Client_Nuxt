import type { Order, OrderResponse } from "@/types/order"; 

// Lấy danh sách order (có phân trang)
export const getOrders = async (
  params?: Record<string, any>
): Promise<OrderResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/orders", { params });
  return res.data.result;
};

// Tạo order mới
export const createOrder = async (data: any): Promise<Order> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post("/orders", data);
  return res.data.result;
};

// Lấy lịch sử mua hàng của user hiện tại
export const getPurchaseHistory = async (
  params?: Record<string, any>
): Promise<OrderResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/my-orders", { params });
  return res.data.result;
};
