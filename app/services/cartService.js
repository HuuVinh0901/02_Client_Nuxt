import axios from "../plugins/axios";

export const getCartWithDetails = async () => {
  return await axios.get(`/carts`);
};
export const addCartItem = async (productUuid, quantity) => {
  try {
    const response = await axios.post("/carts", {
      product_uuid: productUuid,
      quantity: quantity,
    });
    return response.data; 
  } catch (error) {
    console.error("Lỗi khi thêm vào giỏ hàng:", error);
    throw error;
  }
};
export const deleteCartItem = async (id) => {
  return await axios.delete(`/cart/items/${id}`);
};