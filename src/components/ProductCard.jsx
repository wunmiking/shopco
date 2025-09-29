import { Link } from "react-router"




export default function ProductCard({product}) {
  return (
    <Link to={`/product/${product.id}`} className="relative rounded-md aspect-square group overflow-hidden">
        <img src={product.images[0]} alt={product.title} className="border transition-transform duration-300 group-hover:scale-110" />
        <div className="hidden lg:flex flex-col absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center text-center px-2">
            <p className="text-white font-bold text-xl">
                {product.title}
            </p>
        
            <p className="text-white text-3xl">
                ${product.price}
            </p>
        </div>
        <div className="lg:hidden text-center">
            <p className="font-bold text-xl">{product.title}</p>
            <p className="text-xl">{product.price}</p>
        </div>
    </Link>
  )
}
