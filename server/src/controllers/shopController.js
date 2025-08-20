import Shop from "../models/Shop.js";

export const createShop = async (req, res) => {
  try {
    const { name, description } = req.body;
    const newShop = new Shop({
      name,
      description,
      owner: req.user._id,
    });

    await newShop.save();
    res.status(201).json(newShop);
  } catch (error) {
    console.log("This is the error", error);
    res.status(500).json({ message: "Error creating shop", error });
  }
};

export const getShops = async (req, res) => {
  try {
    const shops = await Shop.find().populate("products");
    res.json(shops);
  } catch (error) {
    res.status(500).json({ message: "Error fetching shops", error });
  }
};

export const getShopById = async (req, res) => {
  try {
    const { id } = req.params;
    const shop = await Shop.findById(id).populate("products");

    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    res.json(shop);
  } catch (error) {
    res.status(500).json({ message: "Error fetching shop", error });
  }
};
export const updateShop = async (req, res) => {
  try {
    const { id } = req.params;

    const shop = await Shop.findById(id);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    if (shop.owner.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this shop" });
    }

    const { name, description } = req.body;
    if (name) shop.name = name;
    if (description) shop.description = description;

    const updatedShop = await shop.save();
    res.json(updatedShop);
  } catch (error) {
    console.log("error  ", error);
    res.status(500).json({ message: "Error updating shop", error });
  }
};
