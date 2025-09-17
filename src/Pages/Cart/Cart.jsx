import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Model } from "../../Components/Model/Model";
import { CartEmpty } from "../CartEmpty/CartEmpty";

export const Cart = ({ cart, handleDec, handleInc, handleRemove }) => {
  const [promocode, setPromocode] = useState("");
  const [discount, setDiscount] = useState("");
  const [invalid, setInvalid] = useState("Invalid Promocode");
  const navigate = useNavigate();

  /// Calculate total
  const getTotalPrice = () => {
    const totalPrice = cart.reduce((total, cartReduceItem) => {
      return total + cartReduceItem.price * cartReduceItem.quantity;
    }, 0);
    return totalPrice - discount;
  };

  /// Apply Promo Code
  const applyPromocode = () => {
    if (promocode === "discount10") {
      setDiscount(getTotalPrice() * 0.1);
      setPromocode("");
    } else {
      setInvalid("Invalid code");
    }
  };

  return (
    <>
      {!cart.length ? (
        <CartEmpty />
      ) : (
        <div className="w-[95%] lg:w-[90%] mx-auto mt-[100px]">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* CART ITEMS */}
            <div className="w-full lg:w-3/4 bg-white p-6 rounded-2xl shadow-md">
              <div className="flex justify-between border-b pb-4">
                <h1 className="font-bold text-2xl text-gray-800">
                  🛒 Shopping Cart
                </h1>
                <h2 className="font-semibold text-lg text-gray-500">
                  {cart.length} Item(s)
                </h2>
              </div>

              {/* HEADERS */}
              <div className="hidden md:flex mt-6 mb-3 text-gray-500 font-semibold text-sm">
                <p className="w-2/5 uppercase">Product</p>
                <p className="w-1/5 text-center uppercase">Quantity</p>
                <p className="w-1/5 text-center uppercase">Price</p>
                <p className="w-1/5 text-center uppercase">Total</p>
              </div>

              {/* CART ITEMS */}
              {cart.map((cartItem) => (
                <div
                  className="flex flex-col md:flex-row items-center border-b py-4 hover:bg-gray-50 transition"
                  key={cartItem.id}
                >
                  {/* Product */}
                  <div className="flex w-full md:w-2/5 items-center">
                    <img
                      src={cartItem.thumbnail}
                      alt={cartItem.title}
                      className="h-20 w-20 object-cover rounded-lg shadow-sm"
                    />
                    <div className="ml-4">
                      <p className="font-semibold text-gray-800">
                        {cartItem.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {cartItem.category}
                      </p>
                      <button
                        onClick={() => handleRemove(cartItem.id)}
                        className="text-red-500 text-xs mt-1 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex justify-center items-center w-full md:w-1/5 mt-3 md:mt-0">
                    <button
                      className="px-3 py-1 border rounded-l-lg bg-gray-100 hover:bg-gray-200"
                      onClick={() => handleDec(cartItem.id)}
                    >
                      −
                    </button>
                    <span className="px-4 font-semibold">
                      {cartItem.quantity}
                    </span>
                    <button
                      className="px-3 py-1 border rounded-r-lg bg-gray-100 hover:bg-gray-200"
                      onClick={() => handleInc(cartItem.id)}
                    >
                      +
                    </button>
                  </div>

                  {/* Price */}
                  <p className="w-full md:w-1/5 text-center text-gray-700 font-semibold">
                    ₹{cartItem.price}
                  </p>

                  {/* Total */}
                  <p className="w-full md:w-1/5 text-center text-gray-700 font-semibold">
                    ₹{cartItem.price * cartItem.quantity}
                  </p>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="mt-6">
                <button
                  onClick={() => navigate("/Allproducts")}
                  className="flex items-center text-indigo-600 font-medium hover:underline"
                >
                  ← Continue Shopping
                </button>
              </div>
            </div>

            {/* ORDER SUMMARY */}
            <div className="w-full lg:w-1/4 bg-white p-6 rounded-2xl shadow-md h-fit">
              <h1 className="font-bold text-xl text-gray-800 border-b pb-4">
                Order Summary
              </h1>

              <div className="flex justify-between mt-6">
                <span className="text-gray-600">Items ({cart.length})</span>
                <span className="font-semibold text-gray-800">
                  ₹{getTotalPrice()}
                </span>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Shipping
                </label>
                <select className="w-full border rounded-lg p-2 text-gray-600">
                  <option>Standard shipping - ₹10.00</option>
                </select>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Promo Code
                </label>
                <input
                  type="text"
                  placeholder="Enter your code"
                  className="w-full border rounded-lg p-2 text-sm"
                  value={promocode}
                  onChange={(e) => setPromocode(e.target.value)}
                />
                {promocode && promocode !== "discount10" ? (
                  <p className="text-red-500 text-xs mt-1">{invalid}</p>
                ) : (
                  <p className="text-gray-400 text-xs mt-1">
                    Use code: discount10
                  </p>
                )}
                {promocode === "discount10" && (
                  <p className="text-green-600 text-xs mt-1">
                    Promo applied successfully
                  </p>
                )}
                <button
                  onClick={applyPromocode}
                  className="w-full mt-3 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
                >
                  Apply Code
                </button>
              </div>

              <div className="border-t mt-6 pt-4 flex justify-between font-semibold text-gray-800">
                <span>Total Cost</span>
                <span>₹{getTotalPrice() + 10}</span>
              </div>

              <button className="w-full mt-5 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold hover:opacity-90 transition">
                <Model />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
