import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const token = Cookies.get("token");
      const res = await axios.get("http://localhost:4000/api/orders", {
        headers: { token },
      });
      setOrders(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = Cookies.get("token");
      await axios.put(
        `http://localhost:4000/api/orderUpdate/${id}?status=${status}`,
        { headers: { token } }
      );
      fetchOrders(); // refresh
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>All Orders</h2>
      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>
              <td>
                {order.items.map((it) => (
                  <div key={it._id}>
                    {it.menuItem?.name} × {it.quantity}
                  </div>
                ))}
              </td>
              <td>₹{order.totalAmount}</td>
              <td>{order.status}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Preparing</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
