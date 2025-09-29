import { useState } from "react";

function ProductDetail() {
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="container">
      {/* Bagian gambar produk */}
      <div className="gallery">
        <div className="image-box"></div>
        <div className="image-box"></div>
        <div className="image-box"></div>
        <div className="image-box"></div>
      </div>

      {/* Bagian detail */}
      <div className="details">
        <h2>Baju Baju - Warna</h2>
        <p className="price">IDR 999,000.00</p>

        {/* Size */}
        <div className="sizes">
          <span>Size:</span>
          {["S", "M", "L"].map((s) => (
            <button
              key={s}
              className={`size-btn ${size === s ? "active" : ""}`}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Quantity */}
        <div className="quantity">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>

        {/* Add to Cart */}
        <button className="add-to-cart">Add to cart</button>

        <h3>Description</h3>
        <p className="desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
    </div>
  );
}

export default ProductDetail;
