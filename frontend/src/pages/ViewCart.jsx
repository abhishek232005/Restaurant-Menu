import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
const ViewCart = () => {
    const navigate=useNavigate()
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const handleIncrease = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };


  const handleDecrease = (id) => {
    const updatedCart = cart
      .map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

 
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const ProceedOrder=async()=>{
    try {
        let token = Cookies.get("token");
        let orderitems=cart.map((it)=>({menuItem:it._id,quantity:it.quantity}))
        const res = await axios.post("http://localhost:4000/api/orders", {
            items:orderitems,
            totalAmount:totalPrice
        },{
          headers: { token: token },
        });

        if(res.data.success){
        // navigate("/orderhistory")
        }
    } catch (error) {
        console.log(error)
    }
  }

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/menu">Back to Menu</Link>
        </div>
      ) : (
        <div>
          <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>₹{item.price}</td>
                  <td>
                    <button onClick={() => handleDecrease(item._id)}>-</button>
                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                    <button onClick={() => handleIncrease(item._id)}>+</button>
                  </td>
                  <td>₹{item.price * item.quantity}</td>
                  <td>
                    <button onClick={() => handleRemove(item._id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: "20px" }}>
            <h3>Total: ₹{totalPrice}</h3>
            <button onClick={ProceedOrder}>Proceed to Checkout</button>
            <Link to="/" style={{ marginLeft: "10px" }}>
              Back to Menu
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewCart;
