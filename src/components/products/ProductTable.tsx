"use client";

import * as React from "react";
import { useGetProductsQuery } from "@/lib/services/api";
import { DataTable } from "@/app/products/data-table";
import { columns } from "@/app/products/columns";

export function ProductsTable({ pageSize = 12 }) {
  const [page, setPage] = React.useState(0);
  const { data, isLoading, isError, isFetching } = useGetProductsQuery({
    page,
    size: pageSize,
  });

  if (isLoading) return <div className="p-6">Loading products...</div>;
  if (isError || !data) {
    return <div className="p-6 text-red-500">Failed to load products.</div>;
  }

  return (
    <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
      <DataTable
        columns={columns}
        productResponse={data}
        onPageChange={setPage}
      />
    </div>
  );
}