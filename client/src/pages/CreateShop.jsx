import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createShop } from "../api";

export default function CreateShop() {
  const [form, setForm] = useState({ name: "", description: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await createShop(form, token);
      navigate("/shops");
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
        <h2 className="text-2xl font-bold mb-4 text-center">Create Shop</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input
          className="w-full p-2 border rounded mb-3"
          placeholder="Shop Name"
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
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Create
        </button>
      </form>
    </div>
  );
}
