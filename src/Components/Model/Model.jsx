import { useState } from "react";
import toast from "react-hot-toast";

export const Model = () => {
  const [openModal, setOpenModal] = useState(false);

  const [orderDetails, setOrderDetails] = useState({
    fullName: "",
    address: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setOrderDetails({ ...orderDetails, [e.target.name]: e.target.value });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (
      !orderDetails.fullName ||
      !orderDetails.address ||
      !orderDetails.pincode
    ) {
      return toast.error("All fields are required");
    }

    toast.success("Order placed successfully!");
    onCloseModal();
  };

  const onCloseModal = () => {
    setOpenModal(false);
    setOrderDetails({ fullName: "", address: "", pincode: "" });
  };

  return (
    <div>
      {/* Checkout Button */}
      <button
        onClick={() => setOpenModal(true)}
        className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:opacity-90 transition "
      >
        Checkout
      </button>

      {/* Modal Overlay */}
      {openModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Modal Box */}
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={onCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl"
            >
              ✕
            </button>

            {/* Header */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Shipping Details
            </h2>

            {/* Form */}
            <form onSubmit={handleOrder} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={orderDetails.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  value={orderDetails.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={orderDetails.pincode}
                  onChange={handleChange}
                  placeholder="Enter pincode"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-3 rounded-lg shadow-lg hover:opacity-90 transition"
              >
                Place Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Model;
