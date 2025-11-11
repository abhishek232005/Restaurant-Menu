import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  // 🧠 Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        let token = Cookies.get("token");
        const res = await axios.get("http://localhost:4000/api/allmenuitem", {
          headers: { token: token },
        });
        setMenuItems(res.data || []);
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();

  }, []);

  // 🛒 Add to cart handler
  const handleAddToCart = (item) => {
    let storedCart = localStorage.getItem("cart");
    storedCart=storedCart ?JSON.parse(storedCart):[]
    const findItem = storedCart.find((cartItem) => cartItem._id === item._id);
    let newCart;

    if (findItem) {
      newCart = storedCart.map((cartItem) =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      newCart = [...storedCart, { ...item, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(newCart));

    alert(`${item.name} added to cart!`);
  };

  // 🧹 Loader
  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading menu...</p>
      </div>
    );

  // 🧩 Menu UI
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Menu Items</h2>

      {menuItems.length === 0 ? (
        <p className="text-center text-muted">No menu items available.</p>
      ) : (
        <div className="row">
          {menuItems.map((item) => (
            <div key={item._id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">{item.name}</h5>
                  <p className="card-text text-muted">{item.description}</p>
                  <h6 className="text-success">₹{item.price}</h6>
                  <span className="badge bg-secondary mb-3">
                    {item.category}
                  </span>
                  <div>
                    <button
                      className="btn btn-outline-primary w-100"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
