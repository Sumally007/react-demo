import React from 'react'

const ProductList = () => {
    const product = [
        { id: 1, name: "phone", price: "1200" },
        { id: 2, name: "laptop", price: "19000" },
        { id: 3, name: "headphone", price: "12000" },
    ]
    return (
        <div>
            {product.map(p => (
                <div key={p.id}>
                    <h1>name: {p.name}</h1>
                    <h1>price: ${p.price}</h1>
                </div>
            ))}
        </div>
    )
}

export default ProductList