export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

export type FetchProductsParams = {
  page: number;
  perPage: number;
  category?: string;
  sort?: string;
  search?: string;
};
