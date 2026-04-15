import { useLoaderData } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Category() {
  const products = useLoaderData();

  return (
    <div>
      <h1>Category</h1>

      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}