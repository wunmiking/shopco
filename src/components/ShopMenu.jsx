import { useState } from "react";
import { Link } from "react-router";
import { RiArrowDownSLine } from "@remixicon/react";

export default function ShopMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* ---------- Desktop Trigger ---------- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hidden md:flex items-center gap-1 cursor-pointer"
      >
        <span>Shop</span>
        <RiArrowDownSLine
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Mega dropdown (desktop only, click-based) */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 grid-cols-4 gap-8 p-6 bg-white shadow-lg rounded-xl w-[700px] z-50 hidden md:grid">
          {/* Category 1 */}
          <div>
            <h3 className="font-bold mb-3">Men</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/shop/men/shirts">Shirts</Link>
              </li>
              <li>
                <Link to="/shop/men/pants">Pants</Link>
              </li>
              <li>
                <Link to="/shop/men/shoes">Shoes</Link>
              </li>
              <li>
                <Link to="/shop/men/accessories">Accessories</Link>
              </li>
            </ul>
          </div>

          {/* Category 2 */}
          <div>
            <h3 className="font-bold mb-3">Women</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/shop/women/dresses">Dresses</Link>
              </li>
              <li>
                <Link to="/shop/women/tops">Tops</Link>
              </li>
              <li>
                <Link to="/shop/women/shoes">Shoes</Link>
              </li>
              <li>
                <Link to="/shop/women/accessories">Accessories</Link>
              </li>
            </ul>
          </div>

          {/* Category 3 */}
          <div>
            <h3 className="font-bold mb-3">Kids</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/shop/kids/tshirts">T-Shirts</Link>
              </li>
              <li>
                <Link to="/shop/kids/shorts">Shorts</Link>
              </li>
              <li>
                <Link to="/shop/kids/shoes">Shoes</Link>
              </li>
              <li>
                <Link to="/shop/kids/jackets">Jackets</Link>
              </li>
            </ul>
          </div>

          {/* Category 4 */}
          <div>
            <h3 className="font-bold mb-3">Collections</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/shop/new-arrivals">New Arrivals</Link>
              </li>
              <li>
                <Link to="/shop/top-selling">Top Selling</Link>
              </li>
              <li>
                <Link to="/shop/sale">On Sale</Link>
              </li>
              <li>
                <Link to="/shop/exclusive">Exclusive</Link>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* ---------- Mobile Accordion ---------- */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between items-center w-full py-3 border-b border-gray-200"
        >
          <span>Shop</span>
          <RiArrowDownSLine
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="pl-4 pr-2 py-2 space-y-4">
            <div>
              <h3 className="font-bold">Men</h3>
              <ul className="pl-2 space-y-1 text-gray-600">
                <li>
                  <Link to="/shop/men/shirts">Shirts</Link>
                </li>
                <li>
                  <Link to="/shop/men/pants">Pants</Link>
                </li>
                <li>
                  <Link to="/shop/men/shoes">Shoes</Link>
                </li>
                <li>
                  <Link to="/shop/men/accessories">Accessories</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">Women</h3>
              <ul className="pl-2 space-y-1 text-gray-600">
                <li>
                  <Link to="/shop/women/dresses">Dresses</Link>
                </li>
                <li>
                  <Link to="/shop/women/tops">Tops</Link>
                </li>
                <li>
                  <Link to="/shop/women/shoes">Shoes</Link>
                </li>
                <li>
                  <Link to="/shop/women/accessories">Accessories</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">Kids</h3>
              <ul className="pl-2 space-y-1 text-gray-600">
                <li>
                  <Link to="/shop/kids/tshirts">T-Shirts</Link>
                </li>
                <li>
                  <Link to="/shop/kids/shorts">Shorts</Link>
                </li>
                <li>
                  <Link to="/shop/kids/shoes">Shoes</Link>
                </li>
                <li>
                  <Link to="/shop/kids/jackets">Jackets</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">Collections</h3>
              <ul className="pl-2 space-y-1 text-gray-600">
                <li>
                  <Link to="/shop/new-arrivals">New Arrivals</Link>
                </li>
                <li>
                  <Link to="/shop/top-selling">Top Selling</Link>
                </li>
                <li>
                  <Link to="/shop/sale">On Sale</Link>
                </li>
                <li>
                  <Link to="/shop/exclusive">Exclusive</Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
