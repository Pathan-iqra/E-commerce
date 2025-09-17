import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

export const AllProducts = ({ addToCart }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [allCategory, setAllCategory] = useState([]);
  const [product, setProduct] = useState([]);
  const [selectProducts, setSelectProducts] = useState("");
  const [showProduct, setShowProduct] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchItem, setSearchItem] = useState("");

  // Fetch all products
  useEffect(() => {
    const getAllProducts = async () => {
      try {
        setLoading(true);
        const res = await axios("https://dummyjson.com/products");
        setAllProducts(res.data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getAllProducts();
  }, []);

  // Fetch categories
  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await axios("https://dummyjson.com/products/category-list");
        setAllCategory(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getCategories();
  }, []);

  // Filter products by category
  const filterProduct = (slug) => {
    setSelectProducts(slug);
    setShowProduct(true);
  };

  useEffect(() => {
    const ProductCategory = async () => {
      try {
        if (selectProducts) {
          setLoading(true);
          const res = await axios(
            `https://dummyjson.com/products/category/${selectProducts}`
          );
          setProduct(res.data.products);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    ProductCategory();
  }, [selectProducts]);

  // Search box handler
  const handleSearchItem = (e) => {
    setSearchItem(e.target.value);
  };

  // 🔹 Apply search filter
  const filteredAllProducts = allProducts.filter((p) =>
    p.title.toLowerCase().includes(searchItem.toLowerCase())
  );

  const filteredCategoryProducts = product.filter((p) =>
    p.title.toLowerCase().includes(searchItem.toLowerCase())
  );

  return (
    <>
      {/* Filters Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-[100px] mb-8 px-5">
        {/* Category Dropdown */}
        <select
          className="border border-gray-300 px-4 py-2 rounded-full bg-white shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          onChange={(e) => {
            if (e.target.value === "") {
              setShowProduct(false);
            } else {
              filterProduct(e.target.value);
            }
          }}
        >
          <option value="">All Products</option>
          {allCategory.map((curElem) => (
            <option
              key={curElem.slug || curElem}
              value={curElem.slug || curElem}
            >
              {curElem.name || curElem}
            </option>
          ))}
        </select>

        {/* Search Box with Icon */}
        <div className="relative w-full sm:w-80">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-12 pr-4 py-2 border border-gray-200 
                       rounded-full bg-gray-50 focus:outline-none focus:ring-2 
                       focus:ring-indigo-500 shadow-sm transition"
            onChange={handleSearchItem}
            value={searchItem}
          />
        </div>
      </div>

      {/* Loader */}
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : showProduct ? (
        // FILTERED CATEGORY PRODUCTS
        <section className="text-gray-600 body-font">
          <div className="container px-5 pb-16 mx-auto">
            {filteredCategoryProducts.length === 0 ? (
              <p className="text-center text-gray-500 text-lg">
                No products found.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredCategoryProducts.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 bg-white border rounded-2xl shadow-md 
                               hover:shadow-xl hover:-translate-y-1 transition duration-300"
                  >
                    <NavLink
                      className="block relative rounded-lg overflow-hidden"
                      to={`/SingleProduct/${item.id}`}
                    >
                      <div className="h-56 flex items-center justify-center bg-gray-50 rounded-lg">
                        <img
                          alt={item.title}
                          src={item.thumbnail}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </NavLink>
                    <div className="mt-4 text-center">
                      <span className="inline-block px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-full">
                        {item.rating.toFixed(1)} / 5
                      </span>
                      <h2 className="mt-2 text-gray-900 text-lg font-semibold truncate">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-indigo-600 font-bold text-lg">
                        ${item.price}
                      </p>
                      <button
                        className="mt-3 w-full bg-indigo-600 text-white py-2 px-4 rounded-lg 
                                   hover:bg-indigo-700 active:scale-95 transition duration-300"
                        onClick={() => addToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        // ALL PRODUCTS (FILTERED)
        <section className="text-gray-600 body-font">
          <div className="container px-5 pb-16 mx-auto">
            {filteredAllProducts.length === 0 ? (
              <p className="text-center text-gray-500 text-lg">
                No products found.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredAllProducts.map((allitem) => (
                  <div
                    key={allitem.id}
                    className="p-5 bg-white border rounded-2xl shadow-md 
                               hover:shadow-xl hover:-translate-y-1 transition duration-300"
                  >
                    <NavLink
                      className="block relative rounded-lg overflow-hidden"
                      to={`/SingleProduct/${allitem.id}`}
                    >
                      <div className="h-56 flex items-center justify-center bg-gray-50 rounded-lg">
                        <img
                          src={allitem.thumbnail}
                          alt={allitem.title}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </NavLink>
                    <div className="mt-4 text-center">
                      <span className="inline-block px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-full">
                        {allitem.rating.toFixed(1)} / 5
                      </span>
                      <h2 className="mt-2 text-gray-900 text-lg font-semibold truncate">
                        {allitem.title}
                      </h2>
                      <p className="mt-1 text-indigo-600 font-bold text-lg">
                        ${allitem.price}
                      </p>
                      <button
                        className="mt-3 w-full bg-indigo-600 text-white py-2 px-4 rounded-lg 
                                   hover:bg-indigo-700 active:scale-95 transition duration-300"
                        onClick={() => addToCart(allitem)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
};
