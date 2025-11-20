'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ title, href,onClick ,className=''}) {

    const path = usePathname()




    return (<Link onClick={onClick} href={href} className={`${className} text-lg font-medium relative transition duration-300 hover:text-cyan-500 ${path === href ? 'text-cyan-500' : ' text-gray-700'} `}>

        {title}
        <span className={`absolute bottom-0 left-0 w-full h-[3px] bg-cyan-600 transition-all duration-300 group-hover:scale-x-50 ${path === href ? 'scale-x-100' : 'scale-x-0 '}`}></span>
    </Link>
    )
}
