import { createBrowserRouter, redirect } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Category from "../pages/Category";
import News from "../pages/News";
import NewsDetails from "../pages/NewsDetails";

import { products, news } from "../data/data";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "products",
        element: <Products />,
        loader: () => products,
      },

      {
        path: "products/:id",
        element: <ProductDetails />,
        loader: ({ params }) => {
          const product = products.find(p => p.id === Number(params.id));
          if (!product) {
            throw redirect("/"); // ❗ неправильний маршрут → на головну
          }
          return product;
        },
      },

      {
        path: "category/:name",
        element: <Category />,
        loader: ({ params }) => {
          return products.filter(p => p.category === params.name);
        },
      },

      {
        path: "news",
        element: <News />,
        loader: () => news,
      },

      {
        path: "news/:id",
        element: <NewsDetails />,
        loader: ({ params }) => {
          const article = news.find(n => n.id === Number(params.id));
          if (!article) throw redirect("/");
          return article;
        },
      },

      {
        path: "*",
        loader: () => redirect("/"), // ❗ fallback
      },
    ],
  },
]);