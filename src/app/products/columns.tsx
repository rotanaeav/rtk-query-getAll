"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types/ProductType";
import { features } from "./data-table-features";

const columnHelper = createColumnHelper<typeof features, Product>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Product Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  }),
  columnHelper.accessor((row) => row.category?.name ?? "Uncategorized", {
    id: "category",
    header: "Category",
    cell: (info) => <span>{info.getValue()}</span>,
    filterFn: (row, id, value) => value === "" || row.getValue(id) === value,
  }),
  columnHelper.accessor("priceOut", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Price
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: (info) => <span>${Number(info.getValue()).toFixed(2)}</span>,
  }),
  columnHelper.accessor("stockQuantity", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Stock
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  }),
  columnHelper.accessor("availability", {
    header: "Status",
    cell: (info) => (
      <span>{info.getValue() ? "In Stock" : "Out of Stock"}</span>
    ),
  }),
]);