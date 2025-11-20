import CategoryFilterButton from "./category-filter-button";

export default function CategoryFilterList({ handleSelect , selectedCategory}) {
    const categories = [
        "Smartphones",
        "Laptops",
        "Mens-watches",
        "Womens-watches",
        "Lighting",
        "Automotive"
      ];

  return (
    <>
      {categories.map((cat) => (
        <CategoryFilterButton
          key={cat}
          title={cat}
          selectedCategory={selectedCategory}
          handleSelect={handleSelect}
        />
      ))}
    </>
  );
}
