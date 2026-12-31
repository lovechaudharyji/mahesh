import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ALL_PRODUCTS } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Positronics Innovation process outputs — syngas, hydrogen, electricity, synthetic fuels, chemicals, vitrified slag, Black Gold Tile, plasma wool and recyclable metals. Search or filter the catalogue and open any product for the full overview.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="bg-page pt-28 pb-20 sm:pb-24">
      <div className="px-4 sm:px-6 lg:px-8">
        <ProductCatalog items={ALL_PRODUCTS} />
      </div>
    </section>
  );
}
