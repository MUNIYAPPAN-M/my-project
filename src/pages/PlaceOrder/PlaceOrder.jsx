

import React, { useState } from "react";
import "./PlaceOrder.css";

const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    city: "",
    pincode: "",
  });
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (!formData.name || !formData.address || !formData.phone || !formData.city || !formData.pincode) {
      alert("⚠️ Please fill all the details!");
      return;
    }
    setPaymentSuccess(true);
  };

  return (
    <div className="place-order">
      <div className="place-order-left">
        <h2 className="title">🛒 Delivery Information</h2>

        {!paymentSuccess ? (
          <>
            <form className="placeorder-form">
              <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
              <input type="text" name="address" placeholder="Delivery Address" value={formData.address} onChange={handleChange} />
              <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
              <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
              <input type="text" name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} />
            </form>

            <button type="button" className="payment-btn" onClick={handlePayment}>
              ✅ Proceed to Payment
            </button>
          </>
        ) : (
          <div className="success-message">
            🎉 Payment Successful! <br />
            Your order has been placed successfully.
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaceOrder;
