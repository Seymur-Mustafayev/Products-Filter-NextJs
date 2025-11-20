'use client'
import Link from "next/link";
import { IoStar } from "react-icons/io5";

export default function ProductCard({ product }) {
  const isOutOfStock = product.stock <= 0;
  
  const productDetailPath = `/products/${product.slug || product.id}`;
  
  const FullStar = ({ rating }) => {
    const fullStars = Math.round(rating);
    const totalStars = 5;
    
    return (
      <div className="flex items-center">
        {[...Array(totalStars)].map((_, i) => (
          <IoStar 
            key={`star-${i}`} 
            className={`w-4 h-4 transition duration-150 ${
              i < fullStars ? 'fill-yellow-500' : 'fill-gray-300'
            }`} 
          />
        ))}
      </div>
    );
  };
  

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.02] ${isOutOfStock ? 'opacity-60 grayscale' : ''}`}>
      
      <Link href={productDetailPath} passHref>
      
      <div className="relative h-auto w-full bg-gray-100 overflow-hidden flex items-center justify-center">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition duration-300 hover:scale-[1.05]"
        />
      </div>
      </Link>

      <div className="p-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600">{product.category}</span>
        <h3 className="text-xl font-bold text-gray-900 mt-1 mb-3 truncate">{product.title || product.name}</h3>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-extrabold text-cyan-700">${product.price?.toFixed(2) || '0.00'}</span>
          <div className="flex items-center text-sm text-yellow-500">
            <FullStar rating={product.rating || 0} />
            <span className="ml-1 text-gray-700 font-semibold">{product.rating?.toFixed(1) || '0.0'}</span>
          </div>
        </div>

        <p className={`text-sm font-medium ${isOutOfStock ? 'text-red-500' : 'text-gray-500'}`}>
          Stok: {isOutOfStock ? 'Bitdi' : `${product.stock} ədəd`}
        </p>

        <Link href={productDetailPath} passHref>
          <button
            disabled={isOutOfStock}
            className={`w-full mt-4 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform ${isOutOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-cyan-600 hover:bg-cyan-700 hover:scale-[1.01] shadow-md'}`}
          >
            {isOutOfStock ? 'Stokda Yoxdur' : 'Ətraflı Bax'}
          </button>
        </Link>
      </div>
    </div>
  );
}