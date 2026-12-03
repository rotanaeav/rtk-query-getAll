"use client";

import { Button } from "@/components/ui/button";
import { ProductResponse } from "@/lib/types/ProductType";

type DataTablePaginationProps ={
  pagination: ProductResponse;
  onPageChange: (newPage: number) => void;
}

export function DataTablePagination({
  pagination,
  onPageChange,
}: DataTablePaginationProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        Page {pagination.number + 1} of {pagination.totalPages} (
        {pagination.totalElements} total products)
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.number - 1)}
          disabled={pagination.first}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.number + 1)}
          disabled={pagination.last}
        >
          Next
        </Button>
      </div>
    </div>
  );
}