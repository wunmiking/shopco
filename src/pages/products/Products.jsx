import { useParams } from "react-router"
import { getAllProductsByCategory } from "../../api/products";
import { useEffect, useState } from "react";
import { SuspenseUI } from "../../components/SuspenseUI";
import ProductCard from "../../components/ProductCard";


export default function Products() {
    // this categoryName was called from the AppRoutes.jsx file
    const {categoryName} = useParams();
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await getAllProductsByCategory(categoryName);
               
                if (res.status === 200) {
                    setData(res.data.products);
                }
            } catch (error) {
                console.log(error);
        setError(error?.response?.data?.message)
            } finally{
                setLoading(false);
            }
        };
        fetchProducts();

    }, [categoryName]) //  this passes the dependency value categoryName so the useEffect will rerun the API each time the categoryName value changes
    return (
    <div className="container mx-auto py-5 px-4">
        <h1 className="text-2xl font-bold">
            Showing products for<span>{categoryName}</span> 
            </h1>
            {error && <ErrorAlert error={error} />}
            {loading ? <SuspenseUI /> : 
            <>
            {data?.length > 0 ? (
            
            <div className="mt-6 grid grid-cols-12 gap-4">
                    {data?.map((product) => (
                            <div className="col-span-6 md:col-span-3" key={product.id}>
                                <ProductCard product={product}/>
                            </div>
                    ) )}
            </div> 
            ) : ( 
            <p className="mt-4">No matching product found in your category</p>
        )}
            </>}
            </div>
  )
}
