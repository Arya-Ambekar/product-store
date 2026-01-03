import {
  getProductRepo,
  getProductsRepo,
  createProductRepo,
  updateProductRepo,
  deleteProductRepo,
} from "../repositories/productRepository.js";

export const getProductsService = async (data) => {
  // Get all products
  try {
    let products = await getProductsRepo(data);
    return products;
  } catch (error) {
    throw error;
  }
};

export const createProductService = async (data) => {
  // Create a product
  try {
    const { name, price, image } = data.body;

    if (!name || !price || !image) {
      throw new Error("All fields are required!");
    }

    let product = await createProductRepo(data);
    return product;
  } catch (error) {
    throw error;
  }
};

export const getProductService = async (data) => {
  // Get a specific product with id
  try {
    const { id } = data.params;
    let product = await getProductRepo(id);
    return product;
  } catch (error) {
    throw error;
  }
};

export const updateProductService = async (data) => {
  // update product
  try {
    let product = await updateProductRepo(data);
    return product;
  } catch (error) {
    throw error;
  }
};

export const deleteProductService = async (data) => {
  // delete product
  try {
    const { id } = data.params;
    let product = await deleteProductRepo(id);
    return product;
  } catch (error) {
    throw error;
  }
};
