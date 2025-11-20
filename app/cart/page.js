'use client';

import { StoreContext } from "@/contexts/store";
import Link from "next/link";
import React, { useContext, useMemo } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { FaTrashAlt } from "react-icons/fa";

const Icon = ({ path, className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none"
        viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
);

export default function CartPage() {
    const { products: cartItems, removeItem, updateQty ,addItem,decreaseItem} = useContext(StoreContext);

    const cartTotal = useMemo(
        () => cartItems.reduce((t, item) => t + item.price * item.quantity, 0),
        [cartItems]
    );

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <h1 className="text-5xl font-extrabold text-gray-900 mb-8 flex items-center">
                    <FaCartShopping className="w-10 h-10 mr-4 text-cyan-600" />
                    Səbətim ({cartItems.length} məhsul)
                </h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-xl">
                        <FaCartShopping path="M9.172 16.172l3.536..." className="w-20 h-20 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-3xl font-bold text-gray-800">Səbətiniz boşdur</h3>
                        <p className="text-gray-500 mt-2 mb-6  text-lg">Hələ heç bir məhsul əlavə etməmisiniz.</p>
                        <Link
                                   href='/products'
                            className=" bg-cyan-600 text-white font-bold py-3 px-6 rounded-full hover:bg-cyan-700 transition transform hover:scale-[1.03]"
                        >
                            Alış-verişə Başla
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        <div className="lg:col-span-2 space-y-6">
                            {cartItems.map(item => (
                                <div key={item.id}
                                    className="flex flex-col sm:flex-row bg-white p-6 rounded-xl shadow-lg border border-gray-100 items-center justify-between">

                                    <div className="flex items-center w-full sm:w-1/2 mb-4 sm:mb-0">
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-lg mr-4 border border-gray-200"
                                            onError={(e) => e.target.src = "https://placehold.co/100x100?text=No+Image"}
                                        />
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                            <p className="text-sm text-gray-500">{item.category}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between w-full sm:w-1/2 sm:ml-4">

                                        
                                        <div className="flex items-center border border-gray-300 rounded-lg">
                                            <button
                                                onClick={() => decreaseItem(item.id)}
                                            
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded-l-lg disabled:opacity-50"
                                            >
                                                <Icon path="M20 12H4" className="w-5 h-5" />
                                            </button>

                                            <span className="px-3 text-lg font-bold text-gray-800">{item.quantity}</span>

                                            <button
                                                onClick={() => addItem(item)}
                                                disabled={item.quantity >= item.stock}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded-r-lg disabled:opacity-50"
                                            >
                                                <Icon path="M12 4v16m8-8H4" className="w-5 h-5" />
                                            </button>
                                        </div>

                                        <span className="text-xl font-extrabold text-cyan-700">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>

                                        <button
                                             onClick={() => removeItem(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition"
                                        >
                                            <FaTrashAlt className="w-6 h-6" />
                                        </button>

                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-1 h-fit">
                            <div className="bg-white p-8 rounded-2xl shadow-xl sticky top-24">

                                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">
                                    Sifarişin Xülasəsi
                                </h2>

                                <div className="space-y-4 text-lg text-gray-700">
                                    <div className="flex justify-between">
                                        <span>Məhsulun Cəmi:</span>
                                        <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                                    </div>

                                    <div className="flex justify-between pt-4 border-t border-gray-200 text-xl font-extrabold">
                                        <span>Ümumi Məbləğ:</span>
                                        <span className="text-cyan-700">${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => alert("Ödəniş səhifəsi nümunəsidir")}
                                    className="w-full mt-8 bg-cyan-600 text-white text-xl font-bold py-3 rounded-xl hover:bg-cyan-700 transition shadow-lg"
                                >
                                    Sifarişi Tamamla
                                </button>

                                <p className="text-sm text-gray-500 mt-3 text-center">
                                    Təhlükəsiz ödəniş (SSL)
                                </p>

                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}
