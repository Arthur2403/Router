import { useLoaderData } from "react-router-dom";

export default function ProductDetails() {
  const product = useLoaderData();

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Category: {product.category}</p>
    </div>
  );
}