import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
import { FaWhatsapp } from "react-icons/fa";

function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id == id);

  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6">
        <h2 className="text-3xl font-semibold">Product Not Found</h2>

        <button
          onClick={() => navigate("/collection")}
          className="px-6 py-3 bg-[#5b2c0c] text-white rounded-lg hover:bg-[#3f1d08] duration-300"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  const phone = "919999999999"; // replace with your WhatsApp number

  return (
    <section className="py-28 bg-[#faf8f5] min-h-screen">

      <div className="max-w-7xl mx-auto px-5">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-10 flex items-center gap-2 px-6 py-3 border border-[#5b2c0c] text-[#5b2c0c] hover:bg-[#5b2c0c] hover:text-white duration-300"
        >
          ← Back
        </button>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* IMAGE */}
          <div className="bg-white shadow-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[650px] object-cover hover:scale-105 duration-500"
            />
          </div>

          {/* DETAILS */}
          <div>

            <p className="uppercase tracking-[6px] text-[#8b6a4d] text-sm">
              {product.category}
            </p>

            <h1 className="text-5xl font-serif text-[#4b2a16] mt-4">
              {product.title}
            </h1>

            <h2 className="text-4xl font-bold text-[#5b2c0c] mt-6">
              ₹ {product.price}
            </h2>

            <p className="text-gray-600 leading-8 mt-8">
              Premium quality kurta crafted with soft fabric for comfort and elegant style.
              Perfect for festivals, weddings, parties and everyday ethnic wear.
            </p>

            {/* QUANTITY */}
            <div className="mt-8 flex items-center gap-4">
              <span className="font-medium text-gray-700">Quantity:</span>

              <button
                onClick={() => setQty((prev) => (prev > 1 ? prev - 1 : 1))}
                className="px-4 py-2 border bg-white"
              >
                -
              </button>

              <span className="px-4 py-2 border bg-white">
                {qty}
              </span>

              <button
                onClick={() => setQty((prev) => prev + 1)}
                className="px-4 py-2 border bg-white"
              >
                +
              </button>
            </div>

            {/* PRODUCT INFO */}
            <div className="mt-10 border bg-white p-6 space-y-5">

              <div className="flex justify-between border-b pb-3">
                <span className="font-medium">Fabric</span>
                <span>Cotton Blend</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-medium">Fit</span>
                <span>Regular Fit</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-medium">Sleeves</span>
                <span>Full Sleeves</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-medium">Occasion</span>
                <span>Wedding / Party Wear</span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium">Availability</span>
                <span className="text-green-600 font-semibold">In Stock</span>
              </div>

            </div>

            {/* WHATSAPP BUTTON */}
            <a
              href={`https://wa.me/${phone}?text=Hi, I am interested in ${product.title}. Quantity: ${qty}. Please confirm price and availability.`}
              target="_blank"
              rel="noreferrer"
            >
              <button className="mt-10 w-full py-4 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-3 text-lg font-medium duration-300">
                <FaWhatsapp size={24} />
                Order on WhatsApp
              </button>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default SingleProduct;