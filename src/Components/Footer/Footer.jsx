import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      {/* Top Section */}
      <div className="container mx-auto px-6 py-16 grid md:grid-cols-5 gap-12">
        {/* Logo & Intro */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-3xl font-extrabold text-white">
            Iqra<span className="text-indigo-500">Shop</span>
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            Elevating your shopping experience with quality products, trusted
            service, and modern style.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-colors"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-colors"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Menu</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 transition">Features</li>
            <li className="hover:text-indigo-400 transition">Info Center</li>
            <li className="hover:text-indigo-400 transition">News Blog</li>
            <li className="hover:text-indigo-400 transition">Login</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Company</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 transition">About Us</li>
            <li className="hover:text-indigo-400 transition">Privacy Policy</li>
            <li className="hover:text-indigo-400 transition">
              Terms & Condition
            </li>
            <li className="hover:text-indigo-400 transition">Careers</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Contact</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 transition">Contact Sales</li>
            <li className="hover:text-indigo-400 transition">+123 654 789</li>
            <li className="hover:text-indigo-400 transition">+564 789 412</li>
            <li className="hover:text-indigo-400 transition">
              support@iqrashop.com
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700"></div>

      {/* Bottom Section */}
      <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2024 IqraShop. All Rights Reserved.</p>
        <p>
          Crafted with <span className="text-indigo-400">♥</span> by IqraShop
        </p>
      </div>
    </footer>
  );
};
