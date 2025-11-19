import Product from "../models/Product.model.js";

// Obtener todos los productos en la BD
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No hay productos cargados" });
    }

    return res.json(products);
  } catch (error) {
    console.error("Error al obtener los productos:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Agregar Producto
export const addProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);

    if (!newProduct) {
      return res.status(400).json({ message: "Campos incompletos" });
    }

    await newProduct.save();
    return res.status(201).json(newProduct);

  } catch (error) {
    console.error("Error al guardar el producto:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ message: "El producto no existe" });
    }

    return res.status(200).json({ message: "Producto eliminado correctamente" });

  } catch (error) {
    console.error("Error al eliminar el producto:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};
