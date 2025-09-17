import { useState } from "react";
import { db } from "../../Firebase/FirebaseAuth"; // your Firebase config
import { collection, addDoc } from "firebase/firestore";
import toast from "react-hot-toast";

export const Contact = () => {
  const [userContact, setUserContact] = useState({
    username: "",
    email: "",
    message: "",
  });

  // handle input change
  const handleContact = (e) => {
    setUserContact({ ...userContact, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmitContact = async (e) => {
    e.preventDefault();

    if (!userContact.username || !userContact.email || !userContact.message) {
      return toast.error("All fields are required!");
    }

    try {
      await addDoc(collection(db, "contactUser"), {
        user: userContact.username,
        email: userContact.email,
        msg: userContact.message,
        createdAt: new Date(),
      });

      toast.success("Message sent successfully ✅");

      setUserContact({
        username: "",
        email: "",
        message: "",
      });
    } catch (err) {
      toast.error("Error saving message: " + err.message);
    }
  };

  return (
    <div>
      <section className="text-gray-600 body-font relative mt-[80px]">
        <div className="container px-5 py-16 mx-auto flex flex-col md:flex-row gap-10">
          {/* Map Section */}
          <div className="lg:w-2/3 md:w-1/2 bg-gray-100 rounded-2xl overflow-hidden shadow-lg relative">
            <iframe
              width="100%"
              height="100%"
              className="absolute inset-0 rounded-2xl"
              frameBorder="0"
              title="map"
              marginHeight="0"
              marginWidth="0"
              scrolling="no"
              src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=Izmir+(My%20Business%20Name)&ie=UTF8&t=&z=14&iwloc=B&output=embed"
              style={{ filter: "grayscale(1) contrast(1.2) opacity(0.5)" }}
            ></iframe>
            <div className="relative z-10 bg-white m-6 p-6 rounded-xl shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="title-font font-semibold text-gray-900 text-sm">
                    ADDRESS
                  </h2>
                  <p className="mt-1 text-gray-600">
                    Your Business Address Here
                  </p>
                </div>
                <div>
                  <h2 className="title-font font-semibold text-gray-900 text-sm">
                    EMAIL
                  </h2>
                  <a className="text-indigo-600 leading-relaxed">
                    example@email.com
                  </a>
                  <h2 className="title-font font-semibold text-gray-900 text-sm mt-4">
                    PHONE
                  </h2>
                  <p className="leading-relaxed text-gray-600">123-456-7890</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/3 md:w-1/2 bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-gray-900 text-3xl font-bold mb-8 text-center">
              Contact Us
            </h2>

            {/* Name */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name
              </label>
              <input
                autoComplete="off"
                type="text"
                name="username"
                value={userContact.username}
                onChange={handleContact}
                className="w-full bg-gray-50 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 text-base px-4 py-3 outline-none transition shadow-sm"
              />
            </div>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                autoComplete="off"
                type="email"
                name="email"
                value={userContact.email}
                onChange={handleContact}
                className="w-full bg-gray-50 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 text-base px-4 py-3 outline-none transition shadow-sm"
              />
            </div>

            {/* Message */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                autoComplete="off"
                name="message"
                value={userContact.message}
                onChange={handleContact}
                className="w-full bg-gray-50 rounded-lg border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 h-32 text-base px-4 py-3 outline-none resize-none transition shadow-sm"
              />
            </div>

            {/* Submit Button */}
            <button
              className="w-full text-white bg-gradient-to-r from-indigo-500 to-purple-600 py-3 px-6 rounded-lg text-lg font-semibold shadow-md hover:from-indigo-600 hover:to-purple-700 focus:ring-4 focus:ring-indigo-300 transition"
              onClick={handleSubmitContact}
            >
              Submit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
