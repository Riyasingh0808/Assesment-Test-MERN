import { useState } from "react";
import { addProduct } from "../api";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function CreateProduct() {
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const shopId = searchParams.get("shop");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await addProduct({ ...form, shopId }, token);
      navigate(`/shops/${shopId}`);
    } catch (err) {
      console.log("error ", err);
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-500 shadow-lg rounded-2xl p-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Create Product</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input
          className="w-full p-2 border rounded mb-3"
          placeholder="Product Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <textarea
          className="w-full p-2 border rounded mb-3"
          placeholder="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          type="number"
          className="w-full p-2 border rounded mb-3"
          placeholder="Price"
          name="price"
          value={form.price}
          onChange={handleChange}
        />
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Add Product
        </button>
      </form>
    </div>
  );
}
