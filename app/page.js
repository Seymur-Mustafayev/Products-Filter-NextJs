'use client'
import InfoCard from "@/components/info-card";
import SectionTitle from "@/components/section-title";
import { MdLaptopMac } from "react-icons/md";
import { GiSmartphone } from "react-icons/gi";
import { FiWatch } from "react-icons/fi";
import { LuToyBrick } from "react-icons/lu";
import Link from "next/link";
import { useContext } from "react";
import { FilterContext } from "@/contexts/filter-context";


export default function Home() {

  const { selectCategory } = useContext(FilterContext)

  return (<>
    <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-gray-900 to-black opacity-80 z-10"></div>
      <div className=" z-20 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Texnologiyanın <span className="text-cyan-500"> Minimalist</span> Təkamülü</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10">MONO, həyatınızı sadələşdirən və funksionallığı artıran yüksək keyfiyyətli, minimalist texnologiya məhsulları təklif edir.</p>
        <Link href='/products' className="bg-cyan-600 text-white text-xl font-bold py-3 px-10 rounded-full shadow-lg hover:bg-cyan-700 transition duration-300 transform hover:scale-105">Products</Link>
      </div>


    </section>

    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <SectionTitle title="Main Categories" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <Link href='/products' onClick={() => selectCategory('Laptops')}>
          <InfoCard icon={<MdLaptopMac className="w-12 h-12 mx-auto text-cyan-600 mb-4" />} heading={'Laptop'} par={'Noutbuk sahəsində ən son yeniliklər.'} />
        </Link>
        <Link href='/products' onClick={() => selectCategory('mens-watches')}>
        <InfoCard icon={<FiWatch className="w-12 h-12 mx-auto text-cyan-600 mb-4" />} heading={'Mens Watches'} par={'Saatlar sahəsində ən son yeniliklər.'} />
        </Link>
        <Link href='/products' onClick={() => selectCategory('mobile-accessories')}>
         <InfoCard icon={<LuToyBrick className="w-12 h-12 mx-auto text-cyan-600 mb-4" />} heading={'Aksessuar'} par={'Aksessuar sahəsində ən son yeniliklər.'} />
        </Link>
        <Link href='/products' onClick={() => selectCategory('smartphones')}>
        <InfoCard icon={<GiSmartphone className="w-12 h-12 mx-auto text-cyan-600 mb-4" />} heading={'Smartphone'} par={'Smartfon sahəsində ən son yeniliklər.'} />
          
        </Link>


        
        
      </div>

    </section>
 
  </>

  );
}
