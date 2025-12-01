// src/components/Homepage/DynamicSectionRenderer.jsx
import React, { useEffect, useState } from "react";
import { getHomepageSections } from "@/api/homepage";
import ProductCard from "@/components/ProductCard";
import ViewAll from "@/components/ViewAll";
import ReviewsSection from "@/components/ReviewsSection";
import { getFashionProducts } from "@/api/products";
import ErrorAlert from "@/components/ErrorAlert";
import SuspenseUI from "@/components/SuspenseUI";

export default function DynamicSectionRenderer() {
  const [sections, setSections] = useState(null);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const s = await getHomepageSections();
        if (!mounted) return;
        setSections(s || []);
      } catch {
        setError("Failed to load homepage config");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const p = await getFashionProducts(12);
        if (!mounted) return;
        setProducts(p || []);
      } catch {
        setError("Failed to load products");
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) return <SuspenseUI />;
  if (error) return <ErrorAlert error={error} />;

  if (!sections || !sections.length) {
    // fallback: render static layout similar to your current Home
    return (
      <>
        <section id="new-arrivals" className="py-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-center">NEW ARRIVALS</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.slice(0, 8).map(p => (
              <ProductCard key={p.id} id={p.id} name={p.title} img={p.thumbnail ?? p.images?.[0]} price={p.price * 1000} rating={4} />
            ))}
          </div>
          <ViewAll to="/shop/new-arrivals" />
        </section>
        <ReviewsSection />
      </>
    );
  }

  // render according to sections config
  return (
    <>
      {sections.map((sec, idx) => {
        if (sec.type === "hero") {
          return (
            <section key={idx} className="py-8">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h1 className="text-5xl font-extrabold">{sec.title}</h1>
                    <p className="text-lg text-gray-600">{sec.subtitle}</p>
                    {sec.cta && <a href={sec.cta.href} className="btn btn-primary mt-4">{sec.cta.label}</a>}
                  </div>
                  <div>
                    <img src={sec.image} alt={sec.title} className="w-full object-contain" />
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "product_grid") {
          const list = sec.source === "top_selling" ? products.slice(8, 16) : products.slice(0, 8);
          return (
            <section key={idx} className="py-8">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl font-extrabold mb-4 text-center">{sec.title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {list.map(p => <ProductCard key={p.id} id={p.id} name={p.title} img={p.thumbnail ?? p.images?.[0]} price={p.price * 1000} rating={4} />)}
                </div>
                <ViewAll to={sec.viewAll || "/shop"} />
              </div>
            </section>
          );
        }

        if (sec.type === "reviews") {
          return (<section key={idx}><ReviewsSection /></section>);
        }

        if (sec.type === "categories") {
          return (
            <section key={idx} className="py-8">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl font-extrabold mb-6 text-center">{sec.title}</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {sec.items?.map((c) => (
                    <a key={c.id} href={c.href} className="block rounded overflow-hidden shadow">
                      <img src={c.image} alt={c.title} className="w-full h-56 object-cover" />
                      <div className="p-4 font-semibold text-center">{c.title}</div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}
    </>
  );
}
