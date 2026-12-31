import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <h1>ShopEasy</h1>
      <Navbar />
      <hr />
      <Outlet />
    </>
  );
}

export default App;
