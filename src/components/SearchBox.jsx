import { RiCloseCircleLine } from "@remixicon/react";
import { useState } from "react";
import { useNavigate } from "react-router";


export default function SearchBox({ revealSearchBox }) {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault(); //prevents default browser behaviour of forms in react, usually a reload of the page, e.preventDefault() ensures that our functions will run when we call it. This is useful when not handling asynchronous operations.
    if (searchQuery && searchQuery.length >= 3) {
      navigate(`/search?query=${searchQuery}`);
    }
  };

  return (
    <div className="container mx-auto p-4 relative">
      <form onSubmit={handleSubmit}>
        <label className="input input-lg w-full">
          <input className="border-2 rounded-full px-4"
            type="text"
            placeholder="Search Products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </label>
        <button
          className="absolute right-12 inset-y-0 cursor-pointer"
          type="button"
          onClick={revealSearchBox}
        >
          <RiCloseCircleLine />
        </button>
      </form>
    </div>
  );
}
