import { TbTruckDelivery } from "react-icons/tb";
import { TbTruckReturn } from "react-icons/tb";
import { RiSecurePaymentLine } from "react-icons/ri";
import { TiShoppingCart } from "react-icons/ti";
import g1 from "../../assets/g1.webp";
import g2 from "../../assets/g2.jpg";
import g3 from "../../assets/g3.avif";
import g5 from "../../assets/g5.jpg";
import g4 from "../../assets/g4.jpg";
import g6 from "../../assets/g6.webp";
import { Model } from "../Model/Model";
export const Service = () => {
  return (
    <>
      <div className="container mx-auto px-5 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: <TbTruckDelivery size={40} />, text: "Free Shipping" },
          { icon: <TiShoppingCart size={40} />, text: "Authentic Products" },
          { icon: <TbTruckReturn size={40} />, text: "Easy Return" },
          { icon: <RiSecurePaymentLine size={40} />, text: "Secure Payment" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-xl py-8 px-6 flex flex-col items-center justify-center gap-3 text-center border hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <span className="text-red-500">{item.icon}</span>
            <p className="font-semibold text-gray-800">{item.text}</p>
          </div>
        ))}
      </div>
      <section className="py-16 bg-gray-50">
        <h1 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Trending Fashion
        </h1>
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={g1}
              className="rounded-lg shadow hover:scale-105 transition"
            />
            <img
              src={g5}
              className="rounded-lg shadow hover:scale-105 transition"
            />
            <img
              src={g2}
              className="col-span-2 rounded-lg shadow hover:scale-105 transition"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={g4}
              className="col-span-2 rounded-lg shadow hover:scale-105 transition"
            />
            <img
              src={g3}
              className="rounded-lg shadow hover:scale-105 transition"
            />
            <img
              src={g6}
              className="rounded-lg shadow hover:scale-105 transition"
            />
          </div>
        </div>
      </section>
    </>
  );
};
