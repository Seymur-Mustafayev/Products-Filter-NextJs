"use client";
import { use, useContext, useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/lib/products";
import {
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/20/solid";
import { StoreContext } from "@/contexts/store";
import Notification from "@/components/notification";

const RatingStars = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <StarIconSolid key={`full-${i}`} className="h-4 w-4 text-yellow-400" />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <StarIconSolid key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      ))}
    </div>
  );
};



export default function ProductDetail({ params }) {
  const { addItem,changed } = useContext(StoreContext);

  const unwrappedParams = use(params);
  const { productSlug } = unwrappedParams;

  const [quantity, setQuantity] = useState(1);

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", productSlug],
    queryFn: () => getProduct(productSlug),
    enabled: !!productSlug,
  });

  useEffect(() => {
    if (!changed) return;
  
    const timer = setTimeout(() => {
   
      const el = document.getElementById("notification");
      if (el) el.style.display = "none";
    }, 3000);
  
    return () => clearTimeout(timer);
  }, [changed]);
  const productData = useMemo(() => {
    if (!product) {
      return {
        title: "Yüklənir...",
        description: "",
        price: 0,
        rating: 0,
        stock: 0,
        category: "Kateqoriya",
        imageUrl: "https://dummyimage.com/600x600/ccc/fff.png&text=Y%C3%BCkl%C9%99nir",
      };
    }

    return {
      ...product,
      imageUrl: product.thumbnail || product.images?.[0] || "https://dummyimage.com/600x600/14b8a6/fff.png&text=M%C9%99hsul+%C5%9E%C9%99kli",
      price: product.price || 129.99,
      rating: product.rating || 4.7,
      reviews: product.reviews || [],
      title: product.title || "Məhsul Adı Tapılmadı",
      description: product.description || "Bu məhsul haqqında məlumat yoxdur.",
      stock: product.stock || 0,
      category: product.category || "Kateqoriya",
    };
  }, [product]);

  const {
    imageUrl,
    price,
    rating,
    title: name,
    description,
    stock,
    category,
  } = productData;

  const isOutOfStock = stock <= 0;

  const handleQuantityChange = (type) => {
    if (type === "inc" && quantity < stock) {
      setQuantity((prev) => prev + 1);
    } else if (type === "dec" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddClick = () => {
    addItem({ ...product, quantity: quantity });
    setQuantity(1)
  };

  const handleGoBack = () => {
    window.history.back();
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-2xl font-semibold text-teal-600 animate-pulse">Yüklənir...</div>
      </div>
    );

  if (error || !product)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-xl font-semibold text-red-600">Xəta baş verdi və ya məhsul tapılmadı.</div>
      </div>
    );

  return (
    <>
   {changed && (
        <div id="notification">
          <Notification />
        </div>
      )}
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={handleGoBack}
          className="flex items-center text-cyan-600 hover:text-cyan-700 transition mb-8"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Bütün Məhsullara Geri Dön
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-10 rounded-2xl shadow-xl">
          <div className="lg:sticky lg:top-24 h-full bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden border border-gray-200 shadow-inner">
            <img
              src={imageUrl}
              alt={name}
              className="object-cover w-full h-full transform transition duration-300 hover:scale-[1.05]"
            />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-600">
              {category}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              {name}
            </h1>

            <div className="flex items-center mb-6 space-x-6">
              <span className="text-5xl font-extrabold text-cyan-700">
                ${price.toFixed(2)}
              </span>
              <div className="flex items-center text-xl">
                <RatingStars rating={rating} />
                <span className="ml-2 text-gray-700 font-semibold">
                  {rating.toFixed(1)} / 5.0
                </span>
              </div>
            </div>

            <div className="mb-8 p-4 bg-cyan-50 border-l-4 border-cyan-600 rounded">
              <p className="text-lg text-gray-700 font-medium">
                Stok Vəziyyəti:
                <span
                  className={`font-bold ${
                    stock > 10
                      ? "text-green-600"
                      : stock > 0
                      ? "text-orange-500"
                      : "text-red-600"
                  }`}
                >
                  {stock > 0 ? `${stock} ədəd qalib` : "Stok Bitdi"}
                </span>
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Məhsul Haqqında
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">{description}</p>

            <div className="flex items-center mb-6 space-x-4">
              <h3 className="text-xl font-semibold text-gray-700">Miqdar:</h3>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange("dec")}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="p-3 text-gray-600 hover:bg-gray-100 rounded-l-lg disabled:opacity-50"
                >
                  <MinusIcon className="w-5 h-5" />
                </button>
                <span className="px-5 text-xl font-bold text-gray-800">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange("inc")}
                  disabled={quantity >= stock || isOutOfStock}
                  className="p-3 text-gray-600 hover:bg-gray-100 rounded-r-lg disabled:opacity-50"
                >
                  <PlusIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAddClick}
                disabled={isOutOfStock}
                className={`w-full flex items-center justify-center py-3 rounded-xl text-xl font-bold transition duration-300 transform ${
                  isOutOfStock
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-cyan-600 text-white hover:bg-cyan-700 hover:scale-[1.01] shadow-lg"
                }`}
              >
                <ShoppingCartIcon className="w-6 h-6 mr-3" />
                Səbətə Əlavə Et
              </button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}