import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home/Home";
import { Cart } from "./Pages/Cart/Cart";
import { Layout } from "./Components/Layout/Layout";
import { AllProducts } from "./Components/AllProducts/AllProducts";
import { Login } from "./Pages/Login/Login";
import { Signup } from "./Pages/Signup/Signup";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { auth } from "./Firebase/FirebaseAuth";
import { SingleProduct } from "./Pages/SingleProduct/SingleProduct";
import { About } from "./Components/About/About";
import { Contact } from "./Components/Contact/Contact";

const App = () => {
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      const updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
      toast.success("Product quantity updated in cart");
    } else {
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
      toast.success("Product added to cart");
    }
  };

  // Increase quantity
  const handleInc = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity
  const handleDec = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove product
  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const [username, setUsername] = useState("");

  // Display logged-in username
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) setUsername(user.displayName);
      else setUsername("");
    });

    return () => unsubscribe();
  }, []);

  // Router setup
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout cart={cart} username={username} />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "home",
          element: <Home />,
        },
        {
          path: "cart",
          element: (
            <Cart
              cart={cart}
              handleInc={handleInc}
              handleDec={handleDec}
              handleRemove={handleRemove}
            />
          ),
        },
        {
          path: "allproducts",
          element: <AllProducts addToCart={addToCart} />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "singleproduct/:id",
          element: <SingleProduct addToCart={addToCart} />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "signup",
          element: <Signup />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
};

export default App;

