import {
  DollarSignIcon,
  ImageIcon,
  Package2Icon,
  PlusCircleIcon,
} from "lucide-react";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, fetchProducts } from "../features/product/productSlice";

const AddProduct = () => {
  const [inputProduct, setInputProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const { status } = useSelector((state) => state.products);

  const dispatch = useDispatch();

  const addProductHandler = (e) => {
    e.preventDefault();
    dispatch(addProduct(inputProduct));
    setInputProduct({
      name: "",
      price: "",
      image: "",
    });
  };

  return (
    <dialog id="add_product_modal" className="modal">
      <div className="modal-box ">
        {/* Close Button */}
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
            X
          </button>
        </form>

        {/* Modal Header */}
        <h3 className="font-bold text-xl mb-8">Add new product</h3>
        <form
          onSubmit={(e) => {
            addProductHandler(e);
          }}
          className="space-y-6"
        >
          <div className="grid gap-6">
            {/* Product Name Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Product Name
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl3 flex items-center pointer-events-none text-base-content/50">
                  <Package2Icon className="size-5" />
                </div>
                <input
                  type="text"
                  placeholder="Enter product name"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={inputProduct.name}
                  onChange={(e) =>
                    setInputProduct({ ...inputProduct, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Product Price Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">Price</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl3 flex items-center pointer-events-none text-base-content/50">
                  <DollarSignIcon className="size-5" />
                </div>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={inputProduct.price}
                  onChange={(e) =>
                    setInputProduct({ ...inputProduct, price: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Product Image Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Image URL
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl3 flex items-center pointer-events-none text-base-content/50">
                  <ImageIcon className="size-5" />
                </div>
                <input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={inputProduct.image}
                  onChange={(e) =>
                    setInputProduct({ ...inputProduct, image: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-ghost">Cancel</button>
            </form>
            <button
              type="submit"
              className="btn btn-primary min-w-120px"
              disabled={
                !inputProduct.name ||
                !inputProduct.price ||
                !inputProduct.image ||
                status === "loading"
              }
            >
              {status === "loading" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <PlusCircleIcon className="size-5 mr-2" />
                  Add Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Backdrop */}
      <form method="dialog" className="modal-backdrop">
        <button>Close</button>
      </form>
    </dialog>
  );
};

export default AddProduct;
