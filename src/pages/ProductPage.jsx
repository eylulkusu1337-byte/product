import { useEffect, useState } from "react";
import {  useParams } from "react-router";

function ProductPage() {
    const [product, setProducts] = useState();
    const params= useParams()
    useEffect(() => {
      fetch(`https://api.escuelajs.co/api/v1/products/${params.id}`)
        .then((res) => res.json())
        .then((data) => {
          setProducts(data);
        });
    }, []);
  
    if (!product) {
      return <h1>Yuklanmoqda...</h1>;
    }
  
    return (
      <div className="flex gap-2 mt-2">
      <img className="w-32 rounded-md " src={product.images} alt="" />
      <div className="mt-2">
      <h2 className="font-bold">{product.title}</h2>
      <p className="text-xl">{product.description}</p>
      <p className="text-lg font-semibold">Price: ${product.price}</p>
      </div>
      </div>
    );
  }
  
  export default ProductPage