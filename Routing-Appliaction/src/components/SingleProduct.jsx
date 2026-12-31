import { useParams } from "react-router-dom";

function SingleProduct() {
  const { id } = useParams();

  const products = [
    { id: 101, name: "Men T-Shirt", price: 499 },
    { id: 102, name: "Men Jeans", price: 999 },
    { id: 103, name: "Men Shoes", price: 1499 },
  ];

  const product = products.find((item) => item.id === Number(id));

  return (
    <>
      <h2>Product Details</h2>

      {product ? (
        <>
          <p>Name: {product.name}</p>
          <p>Price: ₹{product.price}</p>
        </>
      ) : (
        <p>Product Not Found</p>
      )}
    </>
  );
}

export default SingleProduct;
