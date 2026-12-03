import { ProductsTable } from "@/components/products/ProductTable";
import { Suspense } from "react";

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsTable />
    </Suspense>
  );
}
