import { useEffect, useState } from "react";
import { Link } from "react-router";

function HomePage(){

return(
    <div>
        <h1>Home Page</h1>
        <ProductPage />
    </div>
)

 function ProductPage() {
  const [product, setProducts] = useState([]);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.slice(10, 22));
      });
  }, []);

  return (
    <div className="grid grid-cols-3 gap-2 mb-12">
      {product.map((item) => {
        return (
          <Link key={item.id} to={`/product/${item.id}`}>
            <div >
            <img className="rounded-md hover:shadow-lg"
              src={item.images}
              alt=""
            />

            <h4>
                {item.title}
            </h4>
            </div>
          
          </Link>
        );
      })}
    </div>
  );
}

}

export default HomePage