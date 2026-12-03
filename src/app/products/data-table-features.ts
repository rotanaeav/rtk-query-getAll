import {
  tableFeatures,
  rowSortingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createSortedRowModel,
  createFilteredRowModel,
} from "@tanstack/react-table";

export const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  columnVisibilityFeature,
});
