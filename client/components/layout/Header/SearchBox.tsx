import { Search } from "lucide-react";

export default function SearchBox() {
  return (
    <div className="w-full relative ">
      <input
        type="text"
        placeholder="جستجو"
        className="
          w-full
          bg-[#F0F8FF]
          text-right
          px-3 py-2
          pl-10
          rounded-lg
          border border-gray-300
          outline-none
        "
      />
{/* 
      <Search
        size={20}
        className="absolute
         left-3 top-1/2 
         -translate-y-1/2 
         text-gray-500 
         pointer-events-none"
      /> */}
    </div>
  );
}