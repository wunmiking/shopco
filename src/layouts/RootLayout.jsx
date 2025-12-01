import {
  RiAccountCircleLine,
  RiCopyrightLine,
  RiFacebookCircleFill,
  RiGithubFill,
  RiInstagramLine,
  RiMenuFill,
  RiSearchLine,
  RiShoppingCartLine,
  RiTwitterFill,
  RiMailLine,
} from "@remixicon/react";
import Logo from "../components/Logo";
import { Link, NavLink, Outlet } from "react-router";
import TopSignupBanner from "@/components/TopSignupBanner";
import ShopMenu from "@/components/ShopMenu";

export default function RootLayout() {

  return (
    <div>
      <TopSignupBanner />
      <div className="scroll-auto top-0 left-0 right-0 z-50 bg-white shadow">
        <div className="flex justify-between items-center container mx-auto py-5 px-4">
          <div className="flex items-center gap-2">
            <RiMenuFill className="text-black-700 flex md:hidden" size={30} />
            <Logo />
          </div>
          <div className="gap-10 px-3 justify-center hidden md:flex">
            <ShopMenu />
            <NavLink
              to="/#on-sale"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("on-sale");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <p>On Sale</p>
            </NavLink>
            <NavLink
              to="/#new-arrivals"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("new-arrivals");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <p>New Arrivals</p>
            </NavLink>
            <NavLink
              to="/#top-selling"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("top-selling");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <p>Top Selling</p>
            </NavLink>
            <NavLink
              to="/#brands"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("brands");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <p>Brands</p>
            </NavLink>
          </div>
          <div className="flex items-center gap-4">
            <label className="input w-[577px] h-[40px] hidden lg:flex gap-3 items-start bg-gray-300 rounded-full">
              <RiSearchLine className="text-gray-500 mt-3" size={20} />
              <input
                type="search"
                className="grow"
                placeholder="Search for products"
              />
            </label>
            <div className="text-black-700 flex gap-3" size={30}>
              <RiSearchLine className="lg:hidden" />
              <RiShoppingCartLine />
              <Link to="/account/signin">
                {" "}
                <RiAccountCircleLine />{" "}
              </Link>
            </div>
          </div>
        </div>
        <Outlet />

        <div className="relative mx-auto bg-gray-300 mt-20 pt-35 md:pt-15 text-black items-center text-sm md:text-md justify-center flex  flex-row md:flex-col">
          <div className="absolute -top-45 md:-top-35 left-1/2 -translate-x-1/2 w-[95%] md:w-4/5 md:h-50 lg:w-5/7 mt-10 bg-black text-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            {/* Text */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-left leading-snug">
              STAY UP TO DATE ABOUT <br className="hidden md:block" /> OUR
              LATEST OFFERS
            </h2>

            {/* Form */}
            <form className="flex flex-col gap-3 w-full md:w-auto">
              <div className="relative">
                <RiMailLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="px-4 py-3 pl-10 rounded-full justify-center bg-white text-black w-full md:w-72 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
              >
                Subscribe to Newsletter
              </button>
            </form>
          </div>

          <div className="container mx-auto py-10 px-6 flex flex-col md:flex-row gap-12 md:gap-20 mt-5 md:mt-10 md:items-start md:justify-between">
            <div className="flex flex-col gap-3 md:w-[120px] lg:w-[270px] text-left"> 
      <Logo />
      <p className="text-sm leading-relaxed">
        We have clothes that suit your style and which you're proud to wear. From women to men.
      </p>
      <div className="flex justify-start gap-3 mt-2 text-xl">
        <RiTwitterFill />
        <RiFacebookCircleFill />
        <RiInstagramLine />
        <RiGithubFill />
      </div>
    </div>

                {/* Links Section - grouped in two columns on desktop */}
    <div className="flex flex-col md:flex-row justify-center md:justify-between gap-10 md:gap-20  text-left">

      {/* Column 1 */}
      <div className="flex flex-row gap-15 md:flex-row md:gap-15 lg:gap-20">
        <div>
          <h3 className="font-bold mb-2 text-lg">COMPANY</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/company/about">About</Link></li>
            <li><Link to="/company/features">Features</Link></li>
            <li><Link to="/company/works">Works</Link></li>
            <li><Link to="/company/career">Career</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-lg">HELP</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/help/customer-support">Customer Support</Link></li>
            <li><Link to="/help/delivery-details">Delivery Details</Link></li>
            <li><Link to="/help/terms-conditions">Terms & Conditions</Link></li>
            <li><Link to="/help/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Column 2 */}
      <div className="flex flex-row gap-8 md:flex-row md:gap-15 lg:gap-20">
        <div>
          <h3 className="font-bold mb-2 text-lg">FAQ</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/faq/account">Account</Link></li>
            <li><Link to="/faq/manage-deliveries">Manage Deliveries</Link></li>
            <li><Link to="/faq/orders">Orders</Link></li>
            <li><Link to="/faq/payments">Payments</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-lg">RESOURCES</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/resources/free-ebooks">Free eBooks</Link></li>
            <li><Link to="/resources/development-tutorial">Development Tutorial</Link></li>
            <li><Link to="/resources/how-to-blog">How to - Blog</Link></li>
            <li><Link to="/resources/youtube-playlist">YouTube Playlist</Link></li>
          </ul>
        </div>
      </div>

    </div>
          </div>
        </div>
        <div className=" mx-auto bg-gray-300 text-black py-3 px-2 flex justify-center font-bold gap-1 md:justify-start">
          <div className="container mx-auto flex flex-col md:flex-row items-center md:items-start text-center w-full py-4 text-sm text-zinc-500 justify-between border-t">
            <div className="flex">
              ShopCo. <RiCopyrightLine className="w-4 h-4" />{" "}
              {`2000 - ${new Date().getFullYear()}`} All rights reserved.
            </div>
            <div>
              <Link
                to="/payment-methods"
                className="flex flex-row gap-1 w-10 h-10 justify-center md:justify-end"
              >
                <img src="/Visa-Badge.svg" alt="Visa Card" />
                <img src="/Mastercard-Badge.svg" alt="Mastercard" />
                <img src="/Paypal-Badge.svg" alt="Paypal" />
                <img src="/ApplePay-Badge.svg" alt="Apple Pay" />
                <img src="/GooglePay-Badge.svg" alt="Google Pay" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
