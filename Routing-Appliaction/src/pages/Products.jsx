
import { Outlet, Link } from "react-router-dom";

function Products() {
    return (
        <>
            <h2>Our Products</h2>

            <nav>
                <Link to="/products">Men</Link> |
                <Link to="/products/women">Women</Link> |
                <Link to="/products/kids">Kids</Link>
            </nav>

            <hr />

            <Outlet />
        </>
    );
}

export default Products;
