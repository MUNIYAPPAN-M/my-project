import React, { useState } from "react";

const Checkout = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  const [paymentStatus, setPaymentStatus] = useState("");

  // input handle
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // payment button
  const handlePayment = () => {
    // check all fields are filled
    const allFilled = Object.values(formData).every((val) => val.trim() !== "");
    if (allFilled) {
      setPaymentStatus("Payment Successful ");
    } else {
      setPaymentStatus(" Please fill all delivery information");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Delivery Information</h2>
      <form>
        <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} /> <br />
        <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} /> <br />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} /> <br />
        <input type="text" name="street" placeholder="Street" onChange={handleChange} /> <br />
        <input type="text" name="city" placeholder="City" onChange={handleChange} /> <br />
        <input type="text" name="state" placeholder="State" onChange={handleChange} /> <br />
        <input type="text" name="zip" placeholder="Zip Code" onChange={handleChange} /> <br />
        <input type="text" name="country" placeholder="Country" onChange={handleChange} /> <br />
        <input type="text" name="phone" placeholder="Phone" onChange={handleChange} /> <br />
      </form>

      <h2>Cart Totals</h2>
      <p>Subtotal: Rs.0</p>
      <p>Delivery Fee: Rs.0</p>
      <p>Total: Rs.0</p>

      <button
        type="button"
        onClick={handlePayment}
        style={{
          background: "tomato",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        PROCEED TO PAYMENT
      </button>

      {/* Show success or error message */}
      {paymentStatus && (
        <h3
          style={{
            color: paymentStatus.includes("Successful") ? "green" : "red",
            marginTop: "20px",
          }}
        >
          {paymentStatus}
        </h3>
      )}
    </div>
  );
};

export default Checkout;
