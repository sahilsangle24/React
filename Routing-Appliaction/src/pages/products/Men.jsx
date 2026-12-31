import { Link } from "react-router-dom";
import ProductsData from "../../data/ProductsData";
import "./Products.css";

function Men() {
  const menProducts = ProductsData.filter(
    (product) => product.category === "Men",
  );

  return (
    <>
      <h2>Men's Collection</h2>

      <div className="product-container">
        {menProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>

            <p>Price: ₹{product.price}</p>

            <Link to={`/singleProduct/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default Men;
