import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSpecificShop, updateShop, updateProduct } from "../api";

export default function ShopDetail() {
  const [shop, setShop] = useState();
  const [showShopModal, setShowShopModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(null);
  const [shopForm, setShopForm] = useState({ name: "", description: "" });
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  const navigate = useNavigate();
  const { id: shopId } = useParams();
  const currentUserId = localStorage.getItem("id");

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await getSpecificShop(shopId, token);
        setShop(res.data);
        setShopForm({ name: res.data.name, description: res.data.description });
      } catch (err) {
        console.error("Error fetching shop", err);
      }
    };
    fetchShop();
  }, [shopId]);

  const handleShopChange = (e) => {
    setShopForm({ ...shopForm, [e.target.name]: e.target.value });
  };
  const handleShopUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await updateShop(shopId, shopForm, token);
      setShop(res.data);
      setShowShopModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProductChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };
  const openProductModal = (product) => {
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
    });
    setShowProductModal(product._id);
  };
  const handleProductUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await updateProduct(showProductModal, productForm, token);

      setShop((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p._id === res.data._id ? res.data : p
        ),
      }));
      setShowProductModal(null);
    } catch (err) {
      console.error(err);
    }
  };

  if (!shop) return <p className="p-8">No shop data found</p>;

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">{shop.name}</h2>
          <p className="text-gray-600">{shop.description}</p>
        </div>

        <div className="flex gap-3">
          {currentUserId === shop.owner && (
            <button
              onClick={() => navigate(`/products/create?shop=${shop._id}`)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              + Add Product
            </button>
          )}

          {currentUserId === shop.owner && (
            <button
              onClick={() => setShowShopModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              ✏️ Edit Shop
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {shop.products?.map((p) => (
          <div
            key={p._id}
            className="bg-gray-500 p-4 shadow rounded-xl hover:shadow-lg relative"
          >
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-white">{p.description}</p>
            <p className="text-sm mt-2 font-medium">₹ {p.price}</p>

            {currentUserId === shop.owner && (
              <button
                onClick={() => openProductModal(p)}
                className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 text-sm"
              >
                ✏️
              </button>
            )}
          </div>
        ))}
      </div>

      {showShopModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-500 p-6 rounded-xl w-96 relative">
            <h2 className="text-xl font-bold mb-4">Edit Shop</h2>
            <input
              name="name"
              value={shopForm.name}
              onChange={handleShopChange}
              className="w-full p-2 border rounded mb-3"
              placeholder="Shop Name"
            />
            <textarea
              name="description"
              value={shopForm.description}
              onChange={handleShopChange}
              className="w-full p-2 border rounded mb-3"
              placeholder="Shop Description"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowShopModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleShopUpdate}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {showProductModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-500 p-6 rounded-xl w-96 relative">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>
            <input
              name="name"
              value={productForm.name}
              onChange={handleProductChange}
              className="w-full p-2 border rounded mb-3"
              placeholder="Product Name"
            />
            <textarea
              name="description"
              value={productForm.description}
              onChange={handleProductChange}
              className="w-full p-2 border rounded mb-3"
              placeholder="Product Description"
            />
            <input
              name="price"
              type="number"
              value={productForm.price}
              onChange={handleProductChange}
              className="w-full p-2 border rounded mb-3"
              placeholder="Price"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowProductModal(null)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleProductUpdate}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
