"use client";
import { createContext, useReducer } from "react";
import { useQuery } from "@tanstack/react-query";
import getProducts from "@/lib/products";

export const FilterContext = createContext();

const initialState = {
  products: [],
  selectedCategory: "all",
  searchResults: null,
  rating: 0,
  price: 3999
};

function Reducer(state, action) {
  if (action.type === "SELECT_CATEGORY") {
    return { ...state, selectedCategory: action.payload };
  }
  if (action.type === "SEARCH_PRODUCTS") {
    return { ...state, searchResults: action.payload };
  }
  if (action.type === "SELECT_RATING") {
    return { ...state, rating: action.payload };
  }
  if (action.type === "SELECT_PRICE") {
    return { ...state, price: action.payload };
  }
  return state;
}

export default function FilterContextProvider({ children }) {
  const [state, dispatch] = useReducer(Reducer, initialState);

  const { data, isLoading, error } = useQuery({
    queryKey: ["products", state.selectedCategory],
    queryFn: () => getProducts({ category: state.selectedCategory })
  });

  function selectCategory(category) {
    dispatch({ type: "SELECT_CATEGORY", payload: category });
  }

  function searchProducts(productList) {
    dispatch({ type: "SEARCH_PRODUCTS", payload: productList });
  }

  function selectedRating(value) {
    dispatch({ type: "SELECT_RATING", payload: value });
  }

  function selectPrice(value) {
    dispatch({ type: "SELECT_PRICE", payload: value });
  }

  const ctx = {
    data: data || [],
    isLoading,
    error,
    selectCategory,
    selectedCategory: state.selectedCategory,
    searchResults: state.searchResults,
    searchProducts,
    rating: state.rating,
    selectedRating,
    selectPrice,
    price: state.price
  };

  return <FilterContext.Provider value={ctx}>{children}</FilterContext.Provider>;
}
