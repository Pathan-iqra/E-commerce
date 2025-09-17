import { Outlet } from "react-router-dom";
import { Footer } from "../Footer/Footer";
import { Navbar } from "../Navbar/Navbar";

export const Layout = ({ cart, username }) => {
  return (
    <>
      <Navbar cart={cart} username={username} />
      <Outlet />
      <Footer />
    </>
  );
};
