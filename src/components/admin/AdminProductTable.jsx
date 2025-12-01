// src/admin/components/AdminProductTable.jsx
import React from "react";
import { Link } from "react-router";

export default function AdminProductTable({ products = [], onDelete }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="table w-full">
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td><img src={p.thumbnail} alt={p.title} className="w-16 h-16 object-cover rounded" /></td>
              <td>{p.title}</td>
              <td>₦{Number(p.price).toLocaleString()}</td>
              <td>{p.stock}</td>
              <td>{p.category}</td>
              <td className="space-x-2">
                <Link to={`/admin/products/${p.id}/edit`} className="btn btn-sm">Edit</Link>
                <button onClick={() => onDelete(p.id)} className="btn btn-sm btn-ghost text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
