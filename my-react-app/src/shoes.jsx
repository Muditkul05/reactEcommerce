import { useState, useEffect } from "react";
import './shoes.css';
import {useNavigate} from 'react-router-dom';
function Shoes() {

    const [shoes, setShoes] = useState([]);
    const navigate = useNavigate();

    async function handleBuy(productId) {
        const token = localStorage.getItem('token');
        if(!token){
            alert('Please log in first to add items to your cart.');
            navigate('/login');
            return; 
        }
         const response = await fetch('http://localhost:3000/products/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ productId })
        })
    }
    async function handleCart(productId) {
        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please log in first to add items to your cart.');
            navigate('/login');
            return;
        }
        const response = await fetch('http://localhost:3000/products/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ productId })
        })
    }

    useEffect(() => {
        const fetchShoes = async () => {
            try {
                const response = await fetch('http://localhost:3000/products/shoes');

                const data = await response.json();

                if (response.ok) {
                    const shoeArray = Array.isArray(data) ? data : data.rows;
                    if (shoeArray && Array.isArray(shoeArray)) {
                        setShoes(shoeArray);
                    } else {
                        console.error('Data received is not an array:', data);
                    }
                }
            } catch (error) {
                console.error('failed to load image', error);
            }
        };


        fetchShoes();
    }, []);

    return (
        <div className="shoe-container">
            {shoes.map((shoe, index) => (
                <div key={shoe.id || index} className="shoe">
                    <img src={shoe.image_url} alt={`Shoe ${index}`} className="image" />
                    <h3>{shoe.name}</h3>
                    <h3>{shoe.description}</h3>
                    <h3>{shoe.price}</h3>
                    <h3>stock:</h3>
                    <h3>{shoe.stock}</h3>
                    <div className="card-actions">
                        <img onClick={() => handleCart(shoe.id)} src="/shopcart.png" alt="Add to cart" />
                        <img onClick={() => handleBuy(shoe.id)} src="/shopbag.png" alt="Buy now" />
                    </div>
                </div>

            ))}

        </div>
    );
}

export default Shoes;