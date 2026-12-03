import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ProductResponse } from "../types/ProductType";
type QueryParams = {
  page?: number;
  size?: number;
};
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL }),
  endpoints: (builder) => ({
    getProducts: builder.query<ProductResponse, QueryParams | void>({
      query: (params) => ({
        url: "/api/v1/products",
        params: {
          page: params?.page ?? 0,
          size: params?.size ?? 12,
        },
      }),
    }),
  }),
});
export const { useGetProductsQuery } = api;
