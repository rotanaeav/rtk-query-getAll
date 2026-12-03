"use client";

import * as React from "react";
import {
  type ColumnVisibilityState,
  type SortingState,
  flexRender,
  useTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProductResponse } from "@/lib/types/ProductType";
import { features } from "./data-table-features";
import { DataTableToolbar } from "./data-table-toolbar";
import { DataTablePagination } from "./data-table-pagination";

type DataTableProps = {
  columns: any[];
  productResponse: ProductResponse;
  onPageChange: (newPage: number) => void;
};

export function DataTable({
  columns,
  productResponse,
  onPageChange,
}: DataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({});
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("");

  const categories = React.useMemo(() => {
    const set = new Set<string>();
    productResponse.content.forEach((item) => {
      if (item?.category?.name) set.add(item.category.name);
    });
    return Array.from(set);
  }, [productResponse.content]);

  const filteredData = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return productResponse.content.filter((item) => {
      const matchesSearch =
        query === "" || item.name.toLowerCase().includes(query);
      const matchesCategory =
        category === "" || item.category?.name === category;
      return matchesSearch && matchesCategory;
    });
  }, [productResponse.content, search, category]);

  const table = useTable({
    features,
    data: filteredData,
    columns,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnVisibility,
    },
  });

  return (
    <div className="w-full space-y-4">
      <DataTableToolbar
        table={table}
        categories={categories}
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
      />

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination
        pagination={productResponse}
        onPageChange={onPageChange}
      />
    </div>
  );
}
