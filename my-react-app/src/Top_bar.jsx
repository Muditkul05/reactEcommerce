import { Link } from 'react-router-dom';
import './Topbar.css';
import { useState } from 'react';
import {useNavigate } from 'react-router-dom';

function Topbar() {
    const [search, setSearch] = useState('');
    const [profile, setProfile] = useState(false);
    const [cart, setCart] = useState(false);
    const [cartData, setCartData] = useState([]);
    const navigate = useNavigate();

    const handleProfile = () => {
        setProfile((prev) => !prev);
    };

    const handleCart = async () => {
        const nextCartOpen = !cart;
        setCart(nextCartOpen);

        if (!nextCartOpen) return;

        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:3000/products/cart', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            let items = Array.isArray(data) ? data : (data.rows || []);

            while (Array.isArray(items) && Array.isArray(items[0])) {
                items = items[0];
            }

            if (response.ok && Array.isArray(items)) {
                setCartData(items);
            } else {
                setCartData([]);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };
    
    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <div className="topbar">
            <div className="favicon">
                <Link to="/" className="topbar-icon">
                    <img src="/favicon.png" alt="favicon" className="icon" style={{ cursor: 'pointer' }} />
                </Link>
            </div>
            <div className="Search-bar">
                <input
                    type="text"
                    className="s-bar"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search"
                />
                <img src="/search.png" alt="search" className="search" />
            </div>
            <div className="cart">
                <img
                    src="/cart.png"
                    alt="cart"
                    className="cart-icon"
                    onClick={handleCart}
                    style={{ cursor: 'pointer' }}
                />
              {cart && (
    <div className="cart-dropdown">
        {cartData.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
        ) : (
            <table className="cart-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Name</th>
                        <th>Qty</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {cartData.map((item, index) => (
                        <tr key={item.id || index}>
                            <td>
                                <img
                                    src={item.image_url}
                                    alt={item.name || 'Cart item'}
                                    className="cart-thumb"
                                />
                            </td>
                            <td className="cart-item-name">{item.name}</td>
                            <td className="cart-qty">{item.quantity}</td>
                            <td className="cart-price">
                                ₹{Number(item.price || 0).toLocaleString('en-IN')}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
)}
            </div>
            <div className="profile">
                <img
                    src="/profile.png"
                    alt="profile"
                    className="profile-icon"
                    onClick={handleProfile}
                    style={{ cursor: 'pointer' }}
                />
                {profile && (
                    <div className="profile-dropdown">
                        <ul>
                            <li><Link to="/orders">My Orders</Link></li>
                            <li onClick={() => handleLogout()}>Logout</li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Topbar;