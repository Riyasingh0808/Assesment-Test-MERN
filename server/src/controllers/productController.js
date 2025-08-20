import Products from "../models/Products.js";
import Shop from "../models/Shop.js";

export const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, description, price } = req.body;

    const product = await Products.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const shop = await Shop.findById(product.shop);
    if (!shop) return res.status(404).json({ message: "Shop not found" });

    if (shop.owner.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this product" });
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Error updating product", error });
  }
};

export const addProduct = async (req, res) => {
  try {
    const { shopId, name, price, description } = req.body;

    const shop = await Shop.findById(shopId);
    if (!shop) return res.status(404).json({ message: "Shop not found" });

    const newProduct = new Products({
      name,
      price,
      description,
      shop: shopId,
    });

    await newProduct.save();

    shop.products.push(newProduct._id);
    await shop.save();

    res.status(201).json(newProduct);
  } catch (error) {
    console.log("ERror here main ", error);
    res.status(500).json({ message: "Error adding product", error });
  }
};

export const getProductsByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const products = await Products.find({ shop: shopId });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};
