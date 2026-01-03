import {
  getProductService,
  getProductsService,
  createProductService,
  updateProductService,
  deleteProductService,
} from "../services/productService.js";

export const getProducts = async (req, res) => {
  // Get all products
  try {
    const products = await getProductsService(req);
    res.status(200).json({
      status: true,
      message: "All products receieved successfully.",
      data: products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};

export const createProduct = async (req, res) => {
  // Create a product
  try {
    const product = await createProductService(req);
    res.status(201).json({
      status: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};

export const getProduct = async (req, res) => {
  // Get a specific product with id
  try {
    const product = await getProductService(req);
    res.status(200).json({
      status: true,
      message: "Product received successfully",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};

export const updateProduct = async (req, res) => {
  // update product
  try {
    const product = await updateProductService(req);
    res.status(200).json({
      status: true,
      message: "Product updated successfully.",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};

export const deleteProduct = async (req, res) => {
  // delete product
  try {
    const product = await deleteProductService(req);
    res.status(200).json({
      status: true,
      message: "Product deleted successfully.",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};
