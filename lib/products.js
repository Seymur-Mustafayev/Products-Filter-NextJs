export default async function getProducts({category}) {
    let url = "https://dummyjson.com/products?limit=9";
    if (category && category !== "all") {
        url = `https://dummyjson.com/products/category/${category}`;

    }
  

    const res = await fetch(url);
    if (!res.ok) throw new Error("API sorğusu uğursuz oldu");

    const { products } = await res.json();
    return products;
}


export async function searchProducts(formData) {
    const query = formData.get('value');
    const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    const json = await res.json();
    console.log("Axtarış nəticəsi:", json.products);
    return json.products;
  }
  

export async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);

  if (!res.ok) throw new Error("API sorğusu uğursuz oldu");

  return res.json(); 
}