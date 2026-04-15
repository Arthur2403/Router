import { useLoaderData } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const products = useLoaderData();

  return (
    <div>
      <h1>Products</h1>

      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}