import { useSearchParams } from "react-router";
import { searchProduct } from "../../api/products";
import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import { SuspenseUI } from "../../components/SuspenseUI";
import ErrorAlert from "../../components/ErrorAlert";

export default function Search() {
  const [searchParams] = useSearchParams();
  const queryValue = searchParams.get("query"); //this gets the associated value attached to your searchParams argument
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const searchResult = async () => {
      setLoading(true);
      try {
        const res = await searchProduct(queryValue);
       
        if (res.status === 200) {
          setData(res.data.products);
        }
      } catch (error) {
        console.log(error);
        setError(error?.response?.data?.message);
      } finally {
        setLoading(false);
      }
    };
    searchResult();
  }, [queryValue]);

  return (
    <div className="container mx-auto py-5 px-4">
      <h1 className="text-xl">
        Search result for <strong className="mx-1">'{queryValue}'</strong>{" "}
        <span className="mx-1">({data?.length}) products found</span>{" "}
      </h1>
      <div className="mt-6">
        {error && <ErrorAlert error={error} />}
        {loading ? (
          <SuspenseUI />
        ) : (
          <>
            {data?.length > 0 ? (
              <div className="mt-6 grid grid-cols-12 gap-4">
                {data?.map((product) => (
                  <div className="col-span-6 md:col-span-3" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <p> No product found </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
