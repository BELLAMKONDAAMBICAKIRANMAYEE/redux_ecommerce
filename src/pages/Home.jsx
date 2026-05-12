import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../store/Slices/ProductSlice";

import ProductCard from "./ProductsCard";

function Home() {

  const dispatch = useDispatch();

  const { items, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const filteredProducts = items.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <div>

      <h1>Home Page</h1>

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        }
      </div>

    </div>
  );
}

export default Home;