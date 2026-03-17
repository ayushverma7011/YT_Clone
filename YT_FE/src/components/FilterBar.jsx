import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

export const FilterBar = () => {

  const navigate = useNavigate();
  const categories = [
    { key: "all", value: "All" },
    { key: "javascript", value: "JavaScript" },
    { key: "react", value: "React JS" },
    { key: "live", value: "Live" },
    { key: "music", value: "Music" },
    { key: "dsa", value: "Data Structures" },
    { key: "web-development", value: "Web Development" },
    { key: "gadgets", value: "Gadgets" },
    { key: "comedy", value: "Comedy" },
    { key: "news", value: "News" },
    { key: "sports", value: "Sports" },
    { key: "travel", value: "Travel" }
  ];
const [active, setActive]= useState("all");

const handleClick = (key) =>{
  setActive(key);
  if(key === "all") return navigate("/");
  navigate(`/search-by-category/${key}`);
}
  
  return (
    <div className="bg-black w-full sticky top-[56px] z-30">
      <div className={`
        flex !w-full gap-3 items-center py-3 
        overflow-x-auto no-scrollbar 
        transition-all duration-300
      `}>
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(cat.key)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer flex-shrink-0 ${
              active === cat.key
                ? "bg-white text-black"
                : "bg-[#272727] text-white hover:bg-[#3f3f3f]"
            }`}
          >
            {cat.value}
          </button>
        ))}
      </div>
    </div>
  );
};
