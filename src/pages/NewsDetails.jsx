import { useLoaderData } from "react-router-dom";

export default function NewsDetails() {
  const article = useLoaderData();

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </div>
  );
}