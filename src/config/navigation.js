// src/config/navigation.js

export const navbarLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/shop/new-arrivals" },
  { label: "Top Selling", href: "/shop/top-selling" },
  { label: "About", href: "/company/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  shop: [
    { label: "Men's", href: "/shop/men" },
    { label: "Women's", href: "/shop/women" },
    { label: "Kids", href: "/shop/kids" },
    { label: "Sneakers", href: "/shop/sneakers" },
    { label: "Watches", href: "/shop/watches" },
  ],
  company: [
    { label: "About Us", href: "/company/about" },
    { label: "Careers", href: "/company/career" },
    { label: "Features", href: "/company/features" },
  ],
  support: [
    { label: "Customer Support", href: "/help/customer-support" },
    { label: "Delivery", href: "/help/delivery-details" },
    { label: "Terms", href: "/help/terms-conditions" },
    { label: "Privacy", href: "/help/privacy-policy" },
  ],
};
