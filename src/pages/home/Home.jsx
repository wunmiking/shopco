import { getAllProducts } from "@/api/products";
import ErrorAlert from "@/components/ErrorAlert";
import { SuspenseUI } from "@/components/SuspenseUI";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import useMetaArgs from "@/hooks/useMeta";

/**
 * Home / Landing page component
 * - fetches products from DummyJSON (or your API route)
 * - displays hero, categories and featured products
 */

export default function Home() {
  useMetaArgs({
    title: "Home, ShopCo",
    description: "Welcome To ShopCo Online Fashion Shopping Mall.",
    keywords: "Fashion, Shopping, Online Shopping, Clothes, Accessories",
  });

  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchProducts() {
      try {
        const data = await getAllProducts(50);
        if (mounted) setProducts(data.products); // DummyJSON returns { products: [...] }
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load products");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProducts();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <SuspenseUI />;
  if (error) return <ErrorAlert error={error} />;

  return (
    <>
      {error && <ErrorAlert error={error} />}
      {loading ? (
        <SuspenseUI />
      ) : (
        <>
          <div>
            <div className="container mx-auto space-y-12">
              {/* HERO */}
              <section className="grid grid-cols-1 lg:grid-cols-2">
                <div className="space-y-3">
                  <h1 className="text-4xl md:text-7xl text font-extrabold leading-tight">
                    FIND CLOTHES THAT MATCHES YOUR STYLE
                  </h1>
                  <p className="text-[16px] text-zinc-600 max-w-xl">
                    Browse through our diverse range of meticulously crafted
                    garments, designed to bring out your individuality and cater
                    to your sense of style.
                  </p>
                  <div className="flex gap-4">
                    <Link
                      to="/shop"
                      className="bg-black text-white px-6 py-3 rounded-full shadow hover:bg-gray-300 hover:text-black w-full md:w-50 text-center"
                    >
                      Shop Now
                    </Link>
                  </div>

                  <div className="grid md:flex py-6 gap-5 md:gap-16">
                    <div className="flex flex-row justify-center gap-5 md:gap-18 object-contain">
                      <div>
                        <h3 className="text-3xl font-extrabold">200+</h3>
                        <p>International Brands</p>
                      </div>
                      <div>
                        <h3 className="text-3xl font-extrabold">2,000+</h3>
                        <p>High-Quality Products</p>
                      </div>
                    </div>
                    <div className="mx-auto justify-center gap-5 object-contain">
                      <h3 className="text-3xl font-extrabold">30,000+</h3>
                      <p>Happy Customers</p>
                    </div>
                  </div>
                </div>

                <div className="container mx-auto">
                  <img
                    src="/hero-image-desktop.svg"
                    alt=""
                    className=" h-[70%] w-full"
                  />
                  <img
                    src="/star-vector-hero-image.svg"
                    alt="big star"
                    className="absolute right-[230px] top-[140px] hidden md:block"
                  />
                  <img
                    src="/star-vector-hero-image.svg"
                    alt="little star"
                    className="absolute right-[600px] top-[320px] w-12 hidden md:block"
                  />
                </div>
              </section>
            </div>

            <div className=" mx-auto bg-black py-10 px-5 font-bold items-center">
              <div className="md:w-full md:h-full md:flex gap-30 justify-center space-y-10 md:space-y-0">
                <div className="flex flex-row justify-center gap-5 md:gap-16 object-contain h-6">
                  <img src="/versace-vector.svg" alt="versace" />
                  <img src="/zara-vector.svg" alt="zara" />
                  <img src="/gucci-vector.svg" alt="gucci" />
                </div>
                <div className="flex flex-row justify-center gap-5 md:gap-16 object-contain h-6">
                  <img src="/prada-vector.svg" alt="prada" />
                  <img src="/calvin-klein-vector.svg" alt="calvin klein" />
                </div>
              </div>
            </div>

            <div className="container mx-auto space-y-12">
              {/* NEW ARRIVALS & TOP SELLING TO BE USED TO DISPLAY PRODUCTS FROM API */}
              {/* <section className="container mx-auto space-y-12">
                <h2 className="text-4xl font-extrabold mb-4 text-center">
                  NEW ARRIVALS
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {products.slice(0, 8).map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      className="group block p-3 bg-white rounded-lg shadow-sm"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2">
                        <img
                          src={p.thumbnail ?? p.images?.[0]}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center text-sm font-medium">
                        {p.title}
                      </div>
                      <div className="text-center text-sm font-semibold">
                        ₦{(p.price * 1000).toLocaleString()}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="container mx-auto space-y-12">
                <h2 className="text-4xl font-extrabold mb-4 text-center">
                  TOP SELLING
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {products.slice(8, 16).map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      className="group block p-3 bg-white rounded-lg shadow-sm"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2">
                        <img
                          src={p.thumbnail ?? p.images?.[0]}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center text-sm font-medium">
                        {p.title}
                      </div>
                      <div className="text-center text-sm font-semibold">
                        ₦{(p.price * 1000).toLocaleString()}
                      </div>
                    </Link>
                  ))}
                </div>
              </section> */}

{/* THE TWO SECTIONS BELOW ARE OUR STAND-INS FOR NEW ARRIVALS AND TOP SELLING */}
              <section className="justify-center py-10">
                <h2 className="text-4xl font-extrabold mb-4 text-center">
                  NEW ARRIVALS
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-4">
                  {[
                    {
                      name: "T-shirt with Tape Details",
                      img: "/t-shirt-with-tape-details.png",
                    },
                    { name: "Skinny Fit Jeans", img: "/skinny-fit-jeans.png" },
                    { name: "Checkered Shirt", img: "/checkered-shirt.png" },
                    {
                      name: "Sleeve Striped T-shirt",
                      img: "/sleeve-striped-t-shirt.png",
                    },
                  ].map((c) => (
                    <Link
                      key={c.name}
                      to={`/category/${c.name.toLowerCase()}`}
                      className="group block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2">
                        <img
                          src={c.img}
                          alt={c.name}
                          width={400}
                          height={400}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="text-center text-sm font-medium">
                        {c.name}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* TOP SELLING */}
              <section className="justify-center py-10 border-gray-200 border-t-2">
                <h2 className="text-4xl font-extrabold mb-4 text-center">
                  TOP SELLING
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-4">
                  {[
                    {
                      name: "Vertical Striped Shirt",
                      img: "/vertical-striped-shirt.png",
                    },
                    {
                      name: "Courage Graphic T-shirt",
                      img: "/courage-graphic-t-shirt.png",
                    },
                    {
                      name: "Loose Fit Bermuda Shorts",
                      img: "/loose-fit-bermuda-shorts.png",
                    },
                    {
                      name: "Faded Skinny Jeans",
                      img: "/faded-skinny-jeans.png",
                    },
                  ].map((c) => (
                    <Link
                      key={c.name}
                      to={`/category/${c.name.toLowerCase()}`}
                      className="group block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2">
                        <img
                          src={c.img}
                          alt={c.name}
                          width={400}
                          height={400}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="text-center text-sm font-medium">
                        {c.name}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="container mx-auto px-4 py-12">
                <div className="bg-gray-100 rounded-2xl p-8">
                  <h2 className="text-center text-4xl md:text-4xl font-extrabold tracking-tight mb-8">
                    BROWSE BY DRESS STYLE
                  </h2>

                  {/* Grid wrapper: use inline style for desktop template, switch to stacked on small screens */}
                  <div className="w-full h-full">
                    {/* Mobile-first: stack; md+ apply desktop template via style */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Casual (top-left) */}
                      <Link
                        to="/category/casual"
                        className="relative col-span-3 md:col-span-2 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/casual-dress-style.png"
                          alt="Casual Dress Style"
                          className="w-full h-60 md:h-full object-cover"
                        />
                        <div className="absolute left-4 top-4 bg-white/70 px-3 py-2 rounded text-lg font-semibold text-black">
                          Casual
                        </div>
                      </Link>

                      {/* Formal (large right area spanning two rows) */}
                      <Link
                        to="/category/formal"
                        className="relative col-span-3 md:col-span-1 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/formal-dress-style.png"
                          alt="Formal Dress Style"
                          className="w-full h-60 md:h-full object-cover"
                        />
                        <div className="absolute left-6 top-6 px-4 py-3 rounded text-xl md:text-2xl font-semibold text-black">
                          Formal
                        </div>
                      </Link>

                      {/* Party (bottom-left) */}
                      <Link
                        to="/category/party"
                        className="relative col-span-3 md:col-span-1 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/party-dress-style.png"
                          alt="Party Dress Style"
                          className="w-full h-60 object-cover"
                        />
                        <div className="absolute left-4 top-4 bg-white/70 px-3 py-2 rounded text-lg font-semibold text-black">
                          Party
                        </div>
                      </Link>

                      {/* Gym (bottom-right small card) */}
                      <Link
                        to="/category/gym"
                        className="relative col-span-3 md:col-span-2 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/gym-dress-style.png"
                          alt="Gym Dress Style"
                          className="w-full h-60 object-cover"
                        />
                        <div className="absolute left-4 top-4 bg-white/70 px-3 py-2 rounded text-lg font-semibold text-black">
                          Gym
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </>
  );
}
