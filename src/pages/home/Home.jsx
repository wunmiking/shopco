import { getFashionProducts } from "@/api/products";
import ErrorAlert from "@/components/ErrorAlert";
import { SuspenseUI } from "@/components/SuspenseUI";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import useMetaArgs from "@/hooks/useMeta";
import ReviewsSection from "@/components/ReviewsSection";
import ProductCard from "@/components/ProductCard";
import ViewAll from "@/components/ViewAll";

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

    async function fetchData() {
      try {
        const data = await getFashionProducts(5);
        if (mounted) setProducts(data);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load products");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();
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
          <div className="relative">
            <div className="container mx-auto px-4 md:px-6 lg:px-10 pt-10 md:pt-16 lg:pt-20 pb-0 mb-0">
  {/* HERO */}
  <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
    {/* Text Column */}
    <div className="space-y-4 md:space-y-6 lg:space-y-8">
      <h1 className="text-[45px] md:text-[70px] lg:text-[80px] font-extrabold leading-tight md:max-w-4xl">
        FIND CLOTHES THAT MATCH YOUR STYLE
      </h1>

      <p className="text-[13px] md:text-[18px] lg:text-[15px] text-zinc-600 max-w-2xl md:justify-start">
        Browse through our diverse range of meticulously crafted garments,
        designed to bring out your individuality and cater to your sense of
        style.
      </p>

      <div className="flex gap-4 md:justify-start">
        <Link
          to="/shop"
          className="bg-black text-white px-6 py-3 rounded-full shadow hover:bg-gray-300 hover:text-black w-full md:w-xs text-center"
        >
          Shop Now
        </Link>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-10 mt-6">
        <div className="text-center md:text-left">
          <h5 className="text-3xl md:text-4xl font-extrabold">200+</h5>
          <p>International Brands</p>
        </div>
        <div className="text-center md:text-left">
          <h5 className="text-3xl md:text-4xl font-extrabold">2,000+</h5>
          <p>High-Quality Products</p>
        </div>
        <div className="text-center md:text-left">
          <h5 className="text-3xl md:text-4xl font-extrabold">30,000+</h5>
          <p>Happy Customers</p>
        </div>
      </div>
    </div>

    {/* Image Column */}
    <div className="relative flex justify-center">
      <img
        src="/hero-image-desktop.svg"
        alt="hero"
        className="w-full max-w-3xl object-contain"
      />
      <img
        src="/star-vector-hero-image.svg"
        alt="big star"
        className="absolute top-[20%] right-[15%] w-[8%]"
      />
      <img
        src="/star-vector-hero-image.svg"
        alt="small star"
        className="absolute top-[50%] left-[5%] w-[5%]"
      />
    </div>
  </section>
</div>

            <div className="bg-black py-10 px-6 font-bold">
  <div className="container mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24">
    {/* Brand Group 1 */}
    <div className="flex flex-row flex-wrap justify-center gap-8 md:gap-16 lg:gap-24">
      <img
        src="/versace-vector.svg"
        alt="Versace"
        className="h-5 md:h-8 object-contain"
      />
      <img
        src="/zara-vector.svg"
        alt="Zara"
        className="h-5 md:h-8 object-contain"
      />
      <img
        src="/gucci-vector.svg"
        alt="Gucci"
        className="h-5 md:h-8 object-contain"
      />
    </div>

    {/* Brand Group 2 */}
    <div className="flex flex-row flex-wrap justify-center gap-8 md:gap-16 lg:gap-24">
      <img
        src="/prada-vector.svg"
        alt="Prada"
        className="h-5 md:h-8 object-contain"
      />
      <img
        src="/calvin-klein-vector.svg"
        alt="Calvin Klein"
        className="h-5 md:h-8 object-contain"
      />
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
              <section id="new-arrivals" className="justify-center py-10">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-center">
                  NEW ARRIVALS
                </h2>


      {/* Desktop grid / Mobile scroll */}
      <div className="flex gap-4 overflow-x-auto md:grid md:grid-cols-4 md:gap-6 md:overflow-visible scrollbar-hide">
        {products.slice(0, 4).map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.title}
              img={p.thumbnail ?? p.images?.[0]}
              price={p.price * 1000}
              rating={Math.floor(Math.random() * 2) + 4}
            />

        ))}
      </div>
<ViewAll to="/shop/new-arrivals" />

              </section>

              {/* TOP SELLING */}
              <section id="top-selling" className="justify-center py-6 border-gray-200 border-t-2">
                <h2 className="text-4xl font-extrabold mb-4 text-center">
                  TOP SELLING
                </h2>
                <div className="flex gap-4 overflow-x-auto md:grid md:grid-cols-4 md:gap-6 md:overflow-visible scrollbar-hide">
          {products.slice(8, 12).map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.title}
              img={p.thumbnail ?? p.images?.[0]}
              price={p.price * 1000}
              rating={Math.floor(Math.random() * 2) + 4}
            />
          ))}
        </div>
<ViewAll to="/shop/top-selling" />
              </section>
<ReviewsSection/>
              <section className="mx-auto max-w-6xl px-4 py-12 mt-8 mb-28 md:mt-16 md:mb-10">
  <div className="bg-gray-100 rounded-2xl p-6 md:p-8">
    <h2 className="text-center text-3xl md:text-4xl font-extrabold tracking-tight mb-8">
      BROWSE BY DRESS STYLE
    </h2>
                  {/* Grid wrapper: use inline style for desktop template, switch to stacked on small screens */}
                  <div className="w-full h-full">
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Casual (top-left) */}
                      <Link
                        to="/category/casual"
                        className="relative col-span-3 md:col-span-1 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/casual-dress-style.png"
                          alt="Casual Dress Style"
                          className="w-full h-60 object-fill"
                        />
                        <div className="absolute left-4 top-4 bg-white/70 px-3 py-2 rounded text-lg font-semibold text-black">
                          Casual
                        </div>
                      </Link>

                      {/* Formal (large right area spanning two rows) */}
                      <Link
                        to="/category/formal"
                        className="relative col-span-3 md:col-span-2 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/formal-dress-style.png"
                          alt="Formal Dress Style"
                          className="w-full h-60 object-fill"
                        />
                        <div className="absolute left-6 top-6 px-4 py-3 rounded text-xl md:text-2xl font-semibold text-black">
                          Formal
                        </div>
                      </Link>

                      {/* Party (bottom-left) */}
                      <Link
                        to="/category/party"
                        className="relative col-span-3 md:col-span-2 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/party-dress-style.png"
                          alt="Party Dress Style"
                          className="w-full h-60 object-fill"
                        />
                        <div className="absolute left-4 top-4 bg-white/70 px-3 py-2 rounded text-lg font-semibold text-black">
                          Party
                        </div>
                      </Link>

                      {/* Gym (bottom-right small card) */}
                      <Link
                        to="/category/gym"
                        className="relative col-span-3 md:col-span-1 rounded-xl overflow-hidden shadow-sm"
                      >
                        <img
                          src="/gym-dress-style.png"
                          alt="Gym Dress Style"
                          className="w-full h-60 object-fill"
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
