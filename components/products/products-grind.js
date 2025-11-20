'use client'

import ProductCard from "./product-card";

const ProductsGrind = ({ products }) => {
    let content

    if (products && products.length > 0) {
        content = products.map(product => {
            return <ProductCard key={product.id} product={product} />
        })
    } else {
        content = null;
    }

    return (<>
        {content}
    </>
    )
}
export default ProductsGrind