import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

export const SingleProduct = ({ addToCart }) => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState([]);
  const allProductsNavigate = useNavigate();

  useEffect(() => {
    const SingleProductFetch = async () => {
      try {
        const res = await axios(`https://dummyjson.com/products/${id}`);
        setSingleProduct(res.data);
      } catch (err) {
        toast.error(err.message);
      }
    };
    SingleProductFetch();
  }, [id]);

  const addtoSingleProduct = () => {
    addToCart(singleProduct);
    toast.success("Product added to Cart");
  };

  return (
    <section className="min-h-screen bg-gray-100 py-10 mt-[80px]">
      <div className="container mx-auto px-5">
        {/* Back Button */}
        <button
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white shadow hover:bg-gray-100 text-gray-700 font-medium transition"
          onClick={() => allProductsNavigate("/AllProducts")}
        >
          ← Back to Products
        </button>

        <div className="lg:w-4/5 mx-auto bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="lg:w-1/2 w-full bg-gray-50 flex items-center justify-center p-6">
            <img
              alt={singleProduct.title}
              className="w-full max-h-[450px] object-contain rounded-lg"
              src={singleProduct.thumbnail}
            />
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2 w-full p-8 flex flex-col justify-center space-y-6">
            <h2 className="text-sm uppercase tracking-widest text-indigo-500 font-semibold">
              {singleProduct.brand}
            </h2>
            <h1 className="text-3xl font-bold text-gray-900">
              {singleProduct.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              {[...Array(4)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.17 3.61h3.797c.969 0 1.371 1.24.588 1.81l-3.073 2.232 1.17 3.61c.3.921-.755 1.688-1.54 1.118L10 12.347l-3.063 2.26c-.785.57-1.84-.197-1.54-1.118l1.17-3.61L3.494 8.347c-.783-.57-.38-1.81.588-1.81h3.797l1.17-3.61z" />
                </svg>
              ))}
              <svg
                className="w-5 h-5 text-gray-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.17 3.61h3.797c.969 0 1.371 1.24.588 1.81l-3.073 2.232 1.17 3.61c.3.921-.755 1.688-1.54 1.118L10 12.347l-3.063 2.26c-.785.57-1.84-.197-1.54-1.118l1.17-3.61L3.494 8.347c-.783-.57-.38-1.81.588-1.81h3.797l1.17-3.61z" />
              </svg>
              <span className="text-sm text-gray-600 ml-2">4 Reviews</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {singleProduct.description}
            </p>

            {/* Price + Buttons */}
            <div className="flex items-center gap-6">
              <span className="title-font font-bold text-2xl text-gray-900">
                ₹{singleProduct.price}
              </span>
              <button
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
                onClick={addtoSingleProduct}
              >
                Add to Cart
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
