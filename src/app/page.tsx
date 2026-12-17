import { supabase } from "@/lib/supabase";
import ProductCard from "./component/ProductCard";
import { Product } from "./type/productType";

export default async function Home() {

  const { data, error } = await supabase
    .from('products')
    .select('id,title,brand,category,price,rating,thumbnail')
    .order('rating', { ascending: false })
    .limit(20)

  if (error) {
    return <p className="p-6 text-red-600">Coudld not load the products: {error.message}</p>;
  }

  const product = (data ?? []) as Product[]

  return (
    <main>
      <h1></h1>

      {product.length === 0 ? (
        <p className="text-gray-500">Abhi koi product nahi hai.</p>
      ) : (
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {
            product.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))
          }
        </div>
      )}
    </main>
  );
}
