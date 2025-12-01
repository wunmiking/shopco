import Logo from "@/components/Logo";
import {
  RiCopyrightLine,
  RiFacebookCircleFill,
  RiGithubFill,
  RiInstagramLine,
  RiTwitterFill,
} from "@remixicon/react";
import { Outlet, Link } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[url('/hero-image-desktop.png')] bg-cover bg-center">
      {/* Header */}
      <div className="p-4">
        <Logo />
      </div>

      {/* Main Content (takes up available space) */}
      <div className="flex-grow flex items-center justify-center px-4">
        <Outlet />
      </div>

      {/* Footer Section */}
      <footer className="bg-gray-300 text-black text-sm md:text-md flex flex-col items-center justify-center">
        <div className="py-4 px-4 flex flex-col md:flex-row gap-10 md:gap-20 items-center md:items-start justify-center md:justify-start">
          <div className="flex flex-col gap-2 px-10 md:px-0 w-[400px] md:w-[311px]">
            <h1>SHOP.CO</h1>
            <p>
              We have clothes that suit your style and which you're proud to
              wear. From women to men.
            </p>
            <div className="flex items-start gap-2">
              <RiTwitterFill />
              <RiFacebookCircleFill />
              <RiInstagramLine />
              <RiGithubFill />
            </div>
          </div>

          <div className="flex flex-row gap-23 md:gap-20 pl-1 pr-7 md:pl-0 md:pr-0">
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
                  <Link to="/development-tutorials">
                    Development Tutorial
                  </Link>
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

        {/* Bottom bar */}
        <div className="w-full bg-gray-300 text-black py-3 px-2 font-bold border-t">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between text-center text-sm text-zinc-500">
            <div className="flex items-center">
              ShopCo. <RiCopyrightLine className="w-4 h-4 mx-1" />{" "}
              {`2000 - ${new Date().getFullYear()}`} All rights reserved.
            </div>
            <div className="flex flex-row gap-2 justify-center md:justify-end mt-2 md:mt-0">
              <img src="/Visa-Badge.svg" alt="Visa Card" className="h-6" />
              <img src="/Mastercard-Badge.svg" alt="Mastercard" className="h-6" />
              <img src="/Paypal-Badge.svg" alt="Paypal" className="h-6" />
              <img src="/ApplePay-Badge.svg" alt="Apple Pay" className="h-6" />
              <img src="/GooglePay-Badge.svg" alt="Google Pay" className="h-6" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
