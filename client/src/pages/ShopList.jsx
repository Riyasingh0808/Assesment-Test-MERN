import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getShops } from "../api";

export default function ShopList() {
  const [shops, setShops] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await getShops();
        setShops(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchShops();
  }, []);

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">All Shops</h2>
        <button
          onClick={() => navigate("/shops/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Shop
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shops.map((shop) => (
          <div
            key={shop._id}
            className="bg-gray-500 p-4 shadow rounded-xl cursor-pointer hover:shadow-lg"
            onClick={() => navigate(`/shops/${shop._id}`, { state: { shop } })}
          >
            <h3 className="text-lg font-semibold">{shop.name}</h3>
            <p className="text-white">{shop.description}</p>
            <p className="mt-2 text-sm text-white">
              Products: {shop.products?.length || 0}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
