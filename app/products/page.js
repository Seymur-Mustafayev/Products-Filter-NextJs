"use client";
import CategoryFilterList from "@/components/products/category-filter-list";
import PriceBarFilter from "@/components/products/price-bar-filter";
import ProductsGrind from "@/components/products/products-grind";
import RatingFilterList from "@/components/products/rating-filter-list";
import { SearchInput } from "@/components/search-input";
import SectionTitle from "@/components/section-title";
import { FilterContext } from "@/contexts/filter-context";
import { useContext } from "react";

export default function Products() {
  const {
    data,
    isLoading,
    error,
    selectCategory,
    selectedCategory,
    searchResults,
    searchProducts,
    rating,
    selectedRating,
    selectPrice,
    price
  } = useContext(FilterContext);

  function handleClick(category) {
    searchProducts(null);
    selectedRating(0);
    selectCategory(category.toLowerCase());
  }

  function handleSearch(results) {
    searchProducts(results);
    selectedRating(0);
  }

  function handleRatingFilter(value) {
    selectedRating(value);
  }

  function handleBarChange(e) {
    selectPrice(Number(e.target.value));
  }

  const baseProducts = searchResults || data || [];
  const productsToDisplay = baseProducts
    .filter((item) => item.rating >= rating)
    .filter((item) => item.price <= price);

  return (
    <>
      <section>
        <div className="max-w-3xl m-auto items-center py-4 sm:py-6 lg:py-8 flex flex-col justify-center">
          <SectionTitle title={"Məhsul Kataloqu"} />
          <p>Bütün minimalist texnoloji məhsullarımızı kəşf edin və ehtiyaclarınıza uyğun filtrləyin.</p>
        </div>
      </section>

      <section className="m-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-1/4 w-full top-24 bg-white p-6 rounded-xl shadow-xl border border-gray-200 h-fit lg:sticky">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 10c0 1.1-.9 2-2 2s-2-.9-2-2a2 2 0 114 0zm16 0c0 1.1-.9 2-2 2s-2-.9-2-2a2 2 0 114 0zm-8 10c0 1.1-.9 2-2 2s-2-.9-2-2a2 2 0 114 0z" />
              </svg>
              Filters
            </h2>

            <div className="mb-6 pb-4 border-b border-gray-100">
              <SearchInput onSearch={handleSearch} />
            </div>

            <div className="mb-6 pb-4 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Kateqoriya</h3>
              <div className="space-y-2">
                <CategoryFilterList handleSelect={handleClick} selectedCategory={selectedCategory} />
              </div>
            </div>

            <div className="mb-6 pb-4 border-gray-100 border-b">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Minimum Reytinq</h3>
              <div className="flex flex-wrap gap-2">
                <RatingFilterList handleRatingFilter={handleRatingFilter} selectedRating={selectedRating} />
              </div>
            </div>

            <div className="mb-6 flex flex-col">
              <PriceBarFilter barValue={price} handleBarChange={handleBarChange} />
            </div>

            <button
              onClick={() => {
                handleClick("all");
                searchProducts(null);
                selectedRating(0);
                selectPrice(3999);
              }}
              className="w-full mt-4 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg transition hover:bg-gray-300 flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Filtrləri Təmizlə
            </button>
          </div>

          <div className="lg:w-3/4 w-full">
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-700">
                {isLoading ? "Yüklənir..." : `${productsToDisplay?.length || 0} məhsul tapıldı`}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {isLoading && <p className="col-span-full text-center py-10 text-lg text-cyan-600 font-medium">Məhsullar yüklənir...</p>}

              {error && <p className="col-span-full text-center py-10 text-lg text-red-500 font-medium">Xəta: Məlumat gətirilərkən problem yaşandı.</p>}

              {!isLoading && productsToDisplay?.length > 0 && <ProductsGrind products={productsToDisplay} />}

              {!isLoading && (!productsToDisplay || productsToDisplay.length === 0) && !error && (
                <p className="col-span-full text-center py-10 text-lg text-gray-500">Heç bir məhsul tapılmadı.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
