import { deliveryApi } from "../api/delivery-api";
import { GetCategoriesResponse } from "../interfaces/https/get-categories";
import { GetProcustsResponse } from "../interfaces/https/getProducts";
import { Product } from "../interfaces/products";

interface GetProductsParams {
  page?: number;
  perPage?: number;
  category?: string;
}

export const getProducts = async (params: GetProductsParams) => {
  try {
    const { data } = await deliveryApi.post<GetProcustsResponse>(
      "/products/paginated",
      params
    );

    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getProductCategories = async (): Promise<string[]> => {
  try {
    const { data } = await deliveryApi.get<GetCategoriesResponse>(
      "/products/categories"
    );
    return data.categories ?? [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const getProductDetail = async (productId: number): Promise<Product> => {
  try {
    const { data } = await deliveryApi.get<Product>(`/products/${productId}`);
    return data;
  } catch (error) {
    console.error("Error fetching product detail:", error);
    throw error;
  }
};
