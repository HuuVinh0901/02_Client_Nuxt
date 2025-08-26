// services/cartService.ts
import type { CartResponse, CartItem, AddCartItemPayload } from "@/types/cart";

export const getCartWithDetails = async (): Promise<CartResponse["result"]> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/carts");
  return res.data.result;
};

export const addCartItem = async (payload: AddCartItemPayload): Promise<CartItem> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post("/carts", payload);
  return res.data.result;
};

export const deleteCartItem = async (id: number): Promise<void> => {
  const { $axios } = useNuxtApp();
  await $axios.delete(`/cart/items/${id}`);
};
