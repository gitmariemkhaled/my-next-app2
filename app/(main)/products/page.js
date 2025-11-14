import ProductCard from "@/components/products/ProductCard";
import { Suspense } from "react";

async function ProductPage() {
  return (
    <>
      <h1>THIS IS OUR PRODUCTS</h1>
      <h1>THIS IS OUR PRODUCTS</h1>
      <h1>THIS IS OUR PRODUCTS</h1>
      <h1>THIS IS OUR PRODUCTS</h1>
      <h1>THIS IS OUR PRODUCTS</h1>
      <h1>THIS IS OUR PRODUCTS</h1>

      <Suspense
        fallback={
          <h1 className="text-center text-5xl text-red-600">WAAAAAAAAAAIT</h1>
        }
      >
        <ProductCard />;
      </Suspense>
    </>
  );
}

export default ProductPage;
