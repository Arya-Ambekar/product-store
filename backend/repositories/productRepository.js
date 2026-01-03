import Product from "../models/product.js";

export const getProductsRepo = async (data) => {
  // Get all products
  try {
    let products = await Product.findAll({
      order: [["createdAt", "DESC"]],
    });
    return products;
  } catch (error) {
    throw error;
  }
};

export const createProductRepo = async (data) => {
  // Create a product
  try {
    console.log(data);
    let product = await Product.create(data.body);
    return product;
  } catch (error) {
    throw error;
  }
};

export const getProductRepo = async (data) => {
  // Get a specific product with id
  try {
    let product = await Product.findByPk(data);
    return product;
  } catch (error) {
    throw error;
  }
};

export const updateProductRepo = async (data) => {
  // update product
  const { id } = data.params;
  try {
    const product = await Product.update(data.body, {
      where: { id },
      returning: true,
      plain: true,
    });
    return product;
  } catch (error) {
    throw error;
  }
};

export const deleteProductRepo = async (data) => {
  // delete product
  try {
    const product = await Product.destroy({
      where: { id: data },
    });
    return product;
  } catch (error) {
    throw error;
  }
};
