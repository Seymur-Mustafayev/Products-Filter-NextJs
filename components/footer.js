import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa6";

export default function Footer() {
    return (<footer className="bg-gray-900 text-gray-300 pt-20 pb-10 border-t-4 border-cyan-600">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-12">
            <div className="flex flex-col space-y-5">
                <Link href='/' className="text-5xl  font-extrabold text-white tracking-wider transition  hover:text-cyan-400 ">
                    MONO<span className='inline-block w-3 h-3 bg-cyan-500 rounded-full ml-1'></span></Link>
                <p className="text-gray-400 ">Yüksək texnologiya, minimalist dizayn.</p>
                <div className="flex text-gray-400 space-x-3">
                    <FaInstagram className="w-6 h-6 hover:text-cyan-400 transition" />
                    <FaFacebook className="w-6 h-6 hover:text-cyan-400 transition" />
                    <RiTwitterXFill className="w-6 h-6 hover:text-cyan-400 transition" />
                </div>
            </div>
            <div>
                <h4 className="text-xl font-bold text-white mb-5 uppercase tracking-wider">Səhifələr</h4>
                <ul className="space-y-3">

                    <li><Link className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-[1.03] hover:translate-x-1" href="/">Ana Səhifə</Link></li>
                    <li><Link className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-[1.03] hover:translate-x-1" href='/products'>Kataloq</Link></li>

                </ul>
            </div>
            <div>
                <h4 className="text-xl font-bold text-white mb-5 uppercase tracking-wider">Dəstək</h4>
                <ul className="space-y-3">

                    <li><Link className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-[1.03] hover:translate-x-1" href="/about">FAQ</Link></li>
                    <li><Link className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-[1.03] hover:translate-x-1" href='/about'>Servis Şərtləri</Link></li>

                </ul>
            </div>
            <div>
                <h4 className="text-xl font-bold text-white mb-5 uppercase tracking-wider">Yeniliklərdən Xəbərdar Olun</h4>
                <p className="text-gray-400 "> Ən son məhsullar və endirimlər haqqında ilk siz məlumat alın.</p>
                <form className="flex mt-5">
                    <input type="text" placeholder="Your Email" className="w-full px-4 py-2 rounded-l-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-cyan-500 placeholder-gray-500" />

                    <button className="bg-cyan-600 text-white px-4 py-2 rounded-r-lg font-bold hover:bg-cyan-700 transition">
                        <FaArrowRight className="w-5 h-5" />
                    </button>
                </form>
            </div>

        </div>

       </div>
    </footer>
    )
}
