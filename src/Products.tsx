import { useState, useEffect } from "react";
import axios from "axios";
import { Product } from "./Product";

export const Products = () => {
  const [products, setProducts] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setIsLoading(true);

    const fetchData = async () => {
      try {
        const response = await axios.get("BACKEND ENDPOINT");
        setProducts(response);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {isLoading && <h3>Products are loading...</h3>}
      {error && <h3>An error has ocurred while fetching the products</h3>}
      {products.map((product: any) => (
        <Product product={product} />
      ))}
    </>
  );
};
