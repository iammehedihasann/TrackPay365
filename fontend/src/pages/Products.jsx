import React, { useState } from "react";

const productsData = [
  { id: 1, name: "Smart TV", price: 35000, stock: 12, category: "TV" },
  { id: 2, name: "Refrigerator", price: 42000, stock: 8, category: "Fridge" },
  {
    id: 3,
    name: "Washing Machine",
    price: 28000,
    stock: 5,
    category: "Washing Machine",
  },
];

export default function Products() {
  const [products, setProducts] = useState(productsData);

  // Example: Add product functionality
  const addProduct = () => {
    const name = prompt("Product name:");
    const price = prompt("Price:");
    if (name && price) {
      setProducts([
        ...products,
        {
          id: products.length + 1,
          name,
          price: Number(price),
          stock: 0,
          category: "Other",
        },
      ]);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
          onClick={addProduct}
        >
          + Add Product
        </button>
      </div>
      <div className="bg-white rounded shadow p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="py-2 text-left">Name</th>
              <th className="text-left">Category</th>
              <th className="text-left">Price</th>
              <th className="text-left">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{p.name}</td>
                <td>{p.category}</td>
                <td>৳{p.price}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
