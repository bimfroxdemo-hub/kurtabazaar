import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Collection() {
  const [color, setColor] = useState("all");
  const [fabric, setFabric] = useState("all");
  const [price, setPrice] = useState("all");

  const filteredProducts = products.filter((item) => {
    const matchColor =
      color === "all" || item.color?.toLowerCase() === color;

    const matchFabric =
      fabric === "all" || item.fabric?.toLowerCase() === fabric;

    const priceValue = Number(item.price);

    let matchPrice = true;

    if (price === "low") matchPrice = priceValue <= 1000;
    else if (price === "mid") matchPrice = priceValue > 1000 && priceValue <= 1500;
    else if (price === "high") matchPrice = priceValue > 1500;

    return matchColor && matchFabric && matchPrice;
  });

  return (
    <section className="pt-28 pb-20 bg-[#fcfaf7] min-h-screen overflow-hidden">

      {/* HERO */}
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center border-b border-[#e8ddd0] pb-8">

          <div>
            <span className="uppercase tracking-[8px] text-[#b07a4c] text-sm">
              Premium Collection
            </span>

            <h1 className="mt-4 text-5xl md:text-7xl font-serif text-[#3b2413] leading-tight">
              Our <br /> Collection
            </h1>
          </div>

          <div className="lg:text-right">
            <p className="text-gray-600 leading-8 max-w-xl ml-auto">
              Discover our exclusive range of premium kurtas designed for weddings, festive celebrations and everyday elegance.
            </p>

            <div className="mt-5 inline-flex items-center gap-4 px-5 py-3 border border-[#d9c8b7] bg-white shadow-sm">
              <span className="text-3xl font-bold text-[#5b2c0c]">
                {filteredProducts.length}
              </span>
              <div className="text-left">
                <p className="text-sm text-gray-500">Products</p>
                <p className="font-medium">Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="max-w-7xl mx-auto px-5 mt-8 flex flex-wrap gap-4">

        {/* COLOR */}
        <select
          className="border px-4 py-2 bg-white"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="all">All Colors</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="black">Black</option>
          <option value="white">White</option>
          <option value="green">Green</option>
          <option value="maroon">Maroon</option>
          <option value="gold">Gold</option>
        </select>

        {/* FABRIC */}
        <select
          className="border px-4 py-2 bg-white"
          value={fabric}
          onChange={(e) => setFabric(e.target.value)}
        >
          <option value="all">All Fabrics</option>
          <option value="cotton">Cotton</option>
          <option value="silk">Silk</option>
          <option value="linen">Linen</option>
        </select>

        {/* PRICE */}
        <select
          className="border px-4 py-2 bg-white"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="low">Below ₹1000</option>
          <option value="mid">₹1000 - ₹1500</option>
          <option value="high">Above ₹1500</option>
        </select>

        {/* RESET */}
        <button
          onClick={() => {
            setColor("all");
            setFabric("all");
            setPrice("all");
          }}
          className="px-4 py-2 bg-black text-white"
        >
          Reset
        </button>
      </div>

      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto px-5 mt-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>

    </section>
  );
}

export default Collection;