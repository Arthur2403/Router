import { useLoaderData, Link } from "react-router-dom";

export default function News() {
  const news = useLoaderData();

  return (
    <div>
      <h1>News</h1>

      {news.map(n => (
        <div key={n.id}>
          <Link to={`/news/${n.id}`}>{n.title}</Link>
        </div>
      ))}
    </div>
  );
}