import { Link, useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p><b>Category:</b> {product.category}</p>

      <button onClick={() => navigate(`/products/${product.id}`)}>
        Go to Details
      </button>
    </div>
  );
}