import { useState, useEffect } from "react";
import "./orders.css";
import { Navigate } from "react-router-dom";

function Orders() {
    const [orders, setOrders] = useState([]);
    

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Log in First");
            Navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await fetch("http://localhost:3000/products/orders", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                const data = await response.json();

                if (response.ok) {
                    let list = Array.isArray(data) ? data : (data.rows || data.orders || []);
                    while (Array.isArray(list) && Array.isArray(list[0])) {
                        list = list[0];
                    }
                    setOrders(Array.isArray(list) ? list : []);
                } else {
                    console.error("Failed to fetch orders:", data);
                }
            } catch (err) {
                console.error(err);
            }
        };

        fetchOrders();
    }, []);

    return (
        <div className="orders-container">
            <h2 className="orders-heading">My Orders</h2>

            {orders.length === 0 ? (
                <p className="orders-empty">No orders found.</p>
            ) : (
                <div className="orders-table-wrapper">
                    <table className="order">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Product</th>
                                <th>Description</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((item, index) => (
                                <tr key={item.id || index}>
                                    <td>
                                        <img
                                            src={item.image_url}
                                            alt={item.name || "Order item"}
                                            className="order-thumb"
                                        />
                                    </td>
                                    <td className="order-name">{item.name}</td>
                                    <td className="order-desc">{item.description}</td>
                                    <td className="order-price">₹{item.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Orders;