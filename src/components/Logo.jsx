import { Link } from "react-router";

export default function Logo({ classname }) {
  return (
        <Link to="/" className="flex gap-1 items-center w-fit">
            <h1 className={`font-extrabold text-black font-weight-[700px] text-2xl md:text-3xl w-[160px] h-[30px] ${classname}`}>
        SHOP.CO
      </h1>
    </Link>
  );
}