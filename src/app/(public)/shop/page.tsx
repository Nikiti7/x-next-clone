import { type Product, ProductCard } from "@/src/components/ProductCard";
import { API_URL } from "@/src/constants";

// export const dynamic = 'force-dynamic';

export default async function ShopPage() {
  const responce = await fetch(API_URL, {
    cache: "no-store",
  });
  const products = (await responce.json()) as Product[];

  return (
    <div className="grid grid-cols-2 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}
