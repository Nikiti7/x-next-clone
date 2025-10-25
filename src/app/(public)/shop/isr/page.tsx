import { ProductCard, type Product } from "@/src/components/ProductCard";
import { API_URL } from "@/src/constants";

// export const revalidate = 60;

export default async function ShopISRPage() {
  const responce = await fetch(API_URL, {
    next: { revalidate: 60 },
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
