import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useLocation } from "react-router-dom";

const products = [
  { id: 1, name: "iPhone 15", price: 79999, img: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SL1500_.jpg" },
  { id: 2, name: "Galaxy S24", price: 74999, img: "https://media.croma.com/image/upload/v1705583359/Croma%20Assets/Communication/Mobiles/Images/303861_orazxv.png" },
  { id: 3, name: "AirPods Pro", price: 24999, img: "https://m.media-amazon.com/images/I/61SUj2aKoEL._SL1500_.jpg" },
  { id: 4, name: "OnePlus 12", price: 65999, img: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12-1.jpg" },
  { id: 5, name: "Pixel 8 Pro", price: 85999, img: "https://m.media-amazon.com/images/I/71fFrxnB5yL.jpg" },
  { id: 6, name: "Smartwatch", price: 1499, img: "https://m.media-amazon.com/images/I/61AHiYyu3ZL._SL1500_.jpg" }
];

function Escnm() {
  const location = useLocation();
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const rupee = total;

  const add = (item) => setCart([...cart, item]);
  const remove = (i) => setCart(cart.filter((_, index) => i !== index));

  const place = () => {
    if (!address.trim()) return alert("Enter your address");
    alert(`Order placed!\nTotal: ₹${rupee}\nDelivery Address: ${address}\nPayment Method: Cash on Delivery`);
    setCart([]);
    setAddress("");
  };

  return (
    <div className="container mt-4">
      {/* Show message from Home page */}
      {location.state?.message && (
        <div className="alert alert-info text-center">
          {location.state.message}
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2>Mini Amazon</h2>
          <p>Your favourite online gadget store</p>
        </div>
        {/* Update (Refresh) Button */}
        <button
          className="btn btn-warning"
          onClick={() => window.location.reload()}
        >
          🔄 Update
        </button>
      </div>

      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="p-2 border">
              <img src={p.img} alt={p.name} style={{ width: "100%", height: "200px", objectFit: "contain" }} />
              <h5>{p.name}</h5>
              <p>₹{p.price}</p>
              <button className="btn btn-primary btn-sm" onClick={() => add(p)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <h4>Your Cart</h4>
      {cart.length === 0 ? (
        <p>No items added.</p>
      ) : (
        <>
          <ul className="list-unstyled">
            {cart.map((item, i) => (
              <li key={i} className="d-flex justify-content-between mb-2">
                {item.name} - ₹{item.price}
                <button className="btn btn-danger btn-sm" onClick={() => remove(i)}>Remove</button>
              </li>
            ))}
          </ul>
          <h5>Total: ₹{rupee}</h5>
        </>
      )}

      <div className="mt-3">
        <h5>Enter Delivery Address</h5>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Full address..."
          rows={3}
          className="form-control"
        />
        <button className="btn btn-success mt-2" onClick={place}>
          Place Order (Cash on Delivery)
        </button>
      </div>

      <footer className="text-center mt-5">
        <p>Contact: <a href="mailto:shamnabhanu452004@gmail.com">shamnabhanu452004@gmail.com</a></p>
        <p>© {new Date().getFullYear()} Mini Amazon</p>
      </footer>
    </div>
  );
}

export default Escnm;
