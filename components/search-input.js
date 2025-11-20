"use client";
import { searchProducts } from '@/lib/products'

export const SearchInput = ({ onSearch ,label='Search' }) => {
  async function handleAction(formData) {
    const results = await searchProducts(formData);
    onSearch(results); 
  }

  return (
    <form action={handleAction}>
      <label htmlFor="search" className="block text-gray-700 text-sm font-semibold mb-2">
        {label}
      </label>
      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-cyan-500 transition-all">
        <input
          type="text"
          id="search"
          name="value"
          placeholder="Search"
          className="w-full px-4 py-2 outline-none text-gray-800"
        />
        <button
          type="submit"
          className="bg-cyan-600 text-white px-4 py-2 hover:bg-cyan-700 transition"
        >
          🔍
        </button>
      </div>
    </form>
  );
};
