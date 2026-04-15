import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Craft Shop</h1>

      <h2>Categories</h2>
      <Link to="/category/decor">Decor</Link><br />
      <Link to="/category/furniture">Furniture</Link><br />
      <Link to="/category/clothes">Clothes</Link>

      <h2>News</h2>
      <Link to="/news">Go to News</Link>
    </div>
  );
}