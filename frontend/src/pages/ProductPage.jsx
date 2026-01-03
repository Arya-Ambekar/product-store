import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  deleteProduct,
  fetchProduct,
  updateProduct,
} from "../features/product/productSlice";
import { ArrowLeftIcon, SaveIcon, Trash2Icon } from "lucide-react";

const ProductPage = () => {
  const [updatedProduct, setUpdatedProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [dispatch, id]);

  const { items, status, error, currentProduct } = useSelector(
    (state) => state.products
  );
  useEffect(() => {
    if (currentProduct) {
      setUpdatedProduct({
        name: currentProduct.name,
        image: currentProduct.image,
        price: currentProduct.price,
      });
    }
  }, [currentProduct]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
      navigate("/");
    }
  };

  if (status == "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (status == "failed") {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button onClick={() => navigate("/")} className="btn btn-ghost mb-8">
        <ArrowLeftIcon className="size-4 mr-2" />
        Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="rounded-lg overflow-hidden shadow-lg bg-base-100 h-105">
          <img
            src={updatedProduct?.image || null}
            alt={updatedProduct?.name || null}
            className="size-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="card bg-base-100 shadow-lg">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Edit Product</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatch(updateProduct({ id, product: updatedProduct }));
              }}
              className="space-y-6"
            >
              {/* Product Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Product Name
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  className="input input-bordered w-full"
                  value={updatedProduct?.name}
                  onChange={(e) => {
                    setUpdatedProduct({
                      ...updatedProduct,
                      name: e.target.value,
                    });
                  }}
                />
              </div>

              {/* Product Price */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Price
                  </span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full"
                  value={updatedProduct?.price}
                  onChange={(e) => {
                    setUpdatedProduct({
                      ...updatedProduct,
                      price: e.target.value,
                    });
                  }}
                />
              </div>

              {/* Product Image */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Image URL
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="https://example.com/image.png"
                  className="input input-bordered w-full"
                  value={updatedProduct?.image}
                  onChange={(e) => {
                    setUpdatedProduct({
                      ...updatedProduct,
                      image: e.target.value,
                    });
                  }}
                />
              </div>

              {/* Form Actions */}
              <div className="flex justify-between mt-8">
                <button
                  className="btn btn-error"
                  type="button"
                  onClick={handleDelete}
                >
                  <Trash2Icon className="size-4 mr-2" />
                  Delete Product
                </button>

                <button
                  className="btn btn-primary"
                  type="submit"
                  disabled={
                    status === "loading" ||
                    !updatedProduct.name ||
                    !updatedProduct.image ||
                    !updatedProduct.price
                  }
                >
                  {status === "loading" ? (
                    <span className="loading loading-sm loading-spinner" />
                  ) : (
                    <>
                      <SaveIcon className="size-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
