import { useState } from "react";
import { loginUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsAuth }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser(form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("id", data.user.id);

      setIsAuth(true);

      navigate("/shops");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-500 shadow-lg rounded-2xl p-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          className="w-full p-2 border rounded mb-3"
          placeholder="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="password"
          className="w-full p-2 border rounded mb-3"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <button className="w-full bg-black text-white py-2 rounded hover:bg-white hover:text-black border border-black transition-colors duration-300">
          Login
        </button>

        <p
          className="mt-4 text-sm text-center text-black cursor-pointer hover:underline"
          onClick={() => navigate("/register")}
        >
          Don’t have an account? <span className="font-semibold">Register</span>
        </p>
      </form>
    </div>
  );
}
