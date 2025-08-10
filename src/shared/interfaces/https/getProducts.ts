import { Product } from "../products";

export interface GetProcustsResponse {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  items: Array<Product>;
}
