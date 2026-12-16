import { useState } from 'react';
import { useEffect } from 'react';
import './shoes.css';
function Electronics() {
    const [elec, setElec] = useState([]);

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
        const fetchElec = async () => {
            try {
                const response = await fetch('http://localhost:3000/products/electronics');
                const data = await response.json();
                if (response.ok) {
                    const elecArray = Array.isArray(data) ? data : data.rows;
                    setElec(elecArray);
                } else {
                    console.error('Data received is not an array', data)
                }
            } catch (error) {
                console.error('failed to load image', error);
            }
        };
        fetchElec();
    }, []);
    return (
        <div className='shoe-container'>
            {elec.map((electro , index) => (
                <div key={electro.id || index} className='shoe'>

                    <img src={electro.image_url} alt={index} className='image' />
                    <h3>{electro.name}</h3>
                    <h3>{electro.description}</h3>
                    <h3>{electro.price}</h3>

                    <h3>stock:</h3>
                    <h3>{electro.stock}</h3>

                    <div className="card-actions">
                        <img onClick={() => handleCart(electro.id)} src="/shopcart.png" alt="Add to cart" />
                        <img onClick={() => handleBuy(electro.id)} src="/shopbag.png" alt="Buy now" />
                    </div>
                </div>
            )
            )}
        </div>

    )
}
export default Electronics;