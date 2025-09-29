import {
  RiAccountCircleLine,
  RiArrowDownSLine,
  RiCopyrightLine,
  RiFacebookCircleFill,
  RiGithubFill,
  RiInstagramLine,
  RiMenuFill,
  RiSearchLine,
  RiShoppingCartLine,
  RiTwitterFill,
} from "@remixicon/react";
import Logo from "../components/Logo";
import { Link, NavLink, Outlet } from "react-router";
import TopSignupBanner from "@/components/TopSignupBanner";

export default function RootLayout() {
  // const location = useLocation();
  // const aboutPage = location.pathname === "/about";
  // const featuresPage = location.pathname === "/features";
  // const worksPage = location.pathname === "/works";
  // const careerPage = location.pathname === "/career";

  return (
    <div>
      <TopSignupBanner />
      <div className="scroll-auto top-0 left-0 right-0 z-50 bg-white shadow">
        <div className="flex justify-between items-center container mx-auto py-5 px-4">
          <div className="flex items-center gap-2">
            <RiMenuFill className="text-black-700 flex md:hidden" size={30} />
            <Logo />
          </div>
          <div className="gap-10 px-3 hidden md:flex">
            <NavLink
              to="/#shop"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("shop");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="flex">
                <h1>Shop</h1>
                <RiArrowDownSLine />
              </div>
            </NavLink>
            <NavLink
              to="/#on-sale"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("on-sale");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <h1>On Sale</h1>
            </NavLink>
            <NavLink
              to="/#new-arrivals"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("new-arrivals");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <h1>New Arrivals</h1>
            </NavLink>
            <NavLink
              to="/#brands"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("brands");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <h1>Brands</h1>
            </NavLink>
          </div>
          <div className="flex items-center gap-4">
            <label className="input w-[577px] h-[40px] hidden md:flex gap-3 items-start bg-gray-300 rounded-full">
              <RiSearchLine className="text-gray-500 mt-3" size={20} />
              <input
                type="search"
                className="grow"
                placeholder="Search for products"
              />
            </label>
            <div className="text-black-700 flex gap-3" size={30}>
              <RiSearchLine className="md:hidden" />
              <RiShoppingCartLine />
              <RiAccountCircleLine />
            </div>
          </div>
        </div>
        <Outlet />
        
        <div className="mx-auto bg-gray-300 text-black items-center text-sm md:text-md justify-center flex  flex-row md:flex-col">
          <div className="py-4 px-4 flex flex-col md:flex-row gap-10 md:gap-20 items-center justify-center md:justify-start">
            <div className="flex flex-col gap-2 w-[400px] md:w-[311px]">
              <h1>SHOP.CO</h1>
              <p>
                We have clothes that suits your style and which you're proud to
                wear. From women to men.
              </p>
              <div className="flex items-start gap-2">
                <RiTwitterFill />
                <RiFacebookCircleFill />
                <RiInstagramLine />
                <RiGithubFill />
              </div>
            </div>
            <div className="flex flex-row gap-20">
              <div>
                <h3>COMPANY</h3>
                <ul>
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                  <li>
                    <Link to="/features">Features</Link>
                  </li>
                  <li>
                    <Link to="/works">Works</Link>
                  </li>
                  <li>
                    <Link to="/career">Career</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3>HELP</h3>
                <ul>
                  <li>
                    <Link to="/customer-support">Customer Support</Link>
                  </li>
                  <li>
                    <Link to="/delivery-details">Delivery Details</Link>
                  </li>
                  <li>
                    <Link to="/terms-conditions">Terms & Conditions</Link>
                  </li>
                  <li>
                    <Link to="/privacy-policy">Privacy Policy</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-row px-12 gap-10 md:px-0 md:gap-20">
              <div>
                <h3>FAQ</h3>
                <ul>
                  <li>
                    <Link to="/account">Account</Link>
                  </li>
                  <li>
                    <Link to="/manage-deliveries">Manage Deliveries</Link>
                  </li>
                  <li>
                    <Link to="/orders">Orders</Link>
                  </li>
                  <li>
                    <Link to="/payments">Payments</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3>RESOURCES</h3>
                <ul>
                  <li>
                    <Link to="/free-ebooks">Free eBooks</Link>
                  </li>
                  <li>
                    <Link to="/development-tutorials">Development Tutorial</Link>
                  </li>
                  <li>
                    <Link to="/how-to-blog">How to - Blog</Link>
                  </li>
                  <li>
                    <Link to="/youtube-playist">Youtube Playlist</Link>
                  </li>
                </ul>
              </div>
            </div>
           
          </div>
          
        </div>
         <div className=" mx-auto bg-gray-300 text-black py-3 px-2 flex justify-center font-bold gap-1 md:justify-start">
        <div className="container mx-auto flex flex-col md:flex-row items-center md:items-start text-center w-full py-4 text-sm text-zinc-500 justify-between border-t">
            <div className="flex">
           ShopCo. <RiCopyrightLine className="w-4 h-4" />   {`2000 - ${new Date().getFullYear()}`} All rights reserved.
          </div>
          <div>
            <Link to="/payment-methods"  className="flex flex-row gap-1 w-10 h-10 justify-center md:justify-end">
              <img src="Visa-Badge.svg" alt="Visa Card" />
              <img src="Mastercard-Badge.svg" alt="Mastercard" />
              <img src="Paypal-Badge.svg" alt="Paypal" />
              <img src="ApplePay-Badge.svg" alt="Apple Pay" />
              <img src="GooglePay-Badge.svg" alt="Google Pay" />
            </Link>
          </div>
          </div>
</div>
      </div>
    </div>
  );
}
