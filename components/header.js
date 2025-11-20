'use client'
import Link from "next/link";
import NavLink from "./nav-link";
import { BsCart2 } from "react-icons/bs";
import { FaBars } from "react-icons/fa";
import { useContext, useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { SearchInput } from "./search-input";
import { FilterContext } from "@/contexts/filter-context";
import { useRouter } from "next/navigation";
import { StoreContext } from "@/contexts/store";
export default function Header() {
  const{products}=useContext(StoreContext)
  const [open, setOpen] = useState(false)
  const router = useRouter();

  const {searchProducts,selectedRating}=useContext(FilterContext)
  function handleSearch(results) {
    searchProducts(results);
    selectedRating(0);
    router.push("/products");
    
  }
  
  const cartTotal = useMemo(() => {
    return products.reduce((total, item) => total + item.quantity, 0);
}, [products]);
  function openBar() {
    setOpen(!open)
  }

  function closeBar() {
    setOpen(false)
  }
  return (
    <>
      <header className=" bg-white  sticky top-0 z-50 border-b border-gray-100 shadow-lg  ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <div>
            <Link href="/" className="text-3xl font-extrabold text-gray-900 tracking-wider transition  transform hover:scale-[1.03]">
              MONO<span className="text-cyan-600 ">.</span>
            </Link>
          </div>
          <nav className="hidden lg:flex space-x-8">
            <NavLink title={"Home"} href={'/'} />
            <NavLink title={"Products"} href={'/products'} />
            
          </nav>

          <div className="items-center flex space-x-6">
          
          <div className="hidden lg:flex">
          <SearchInput label="" onSearch={handleSearch} />
          </div>
            <div className="flex lg:hidden  ">
              <FaBars onClick={openBar} className="w-6 h-6 cursor-grab " />

            </div>
            <Link href='/cart' className="relative text-gray-600 hover:text-cyan-600 transition p-2 rounded-full hover:bg-cyan-50" >
              <BsCart2 className="w-5 h-5 " />
             {cartTotal !==0 &&  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full shadow-lg">
                {cartTotal}
                </span>}
            </Link>

          </div>

        </div>


      </header>
      <div className={`w-0 transition-all h-full overflow-hidden absolute top-0 right-0 flex justify-center bg-black/60 backdrop-blur-md border-white/10 shadow-lg ${open ? 'w-[400px]  z-50 ' : ''}`}>
        <div className="flex justify-center items-center">
          <div className=" text-white absolute top-10 right-10">
            <FaTimes onClick={openBar} className="w-8 h-8 cursor-grab  z-51 " />
          </div>
          <nav className="flex flex-col space-y-10 items-center text-white ">
            <NavLink onClick={closeBar} className="text-white text-3xl!" title={"Home"} href={'/'} />
            <NavLink onClick={closeBar} className="text-white text-3xl!" title={"Products"} href={'/products'} />
         
          </nav>
        </div>
      </div>

    </>
  )
}
