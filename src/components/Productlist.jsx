
import React, { useState, useEffect } from 'react'
import Product from './Product'

const Productlist = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const resp = await fetch("https://dummyjson.com/products");

            if (!resp.ok) {
                throw new Error("products not able to fetch");
            }

            const data = await resp.json();
            console.log(data.products);
            setProducts(data.products);
        };

        fetchProducts();
    }, []);

    return (
  <div className="flex flex-wrap gap-5">
    {products.map((product) => (
      <Product
        key={product.id}
        title={product.title}
        thumbnail={product.thumbnail}
        price={product.price}
        rating={product.rating}
        description={product.description}
      />
    ))}
  </div>
);
}

export default Productlist
