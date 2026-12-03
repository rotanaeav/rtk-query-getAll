export type Product = {
  uuid: string;
  name: string;
  stockQuantity: number;
  priceOut: number;
  thumbnail: string | null;
  category?: {
    name: string;
  } | null;
  availability: boolean;
};
export type ProductResponse = {
  content: Product[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
};
