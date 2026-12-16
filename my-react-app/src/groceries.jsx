import { useState } from 'react';
import { useEffect } from 'react';
import './shoes.css';
function Groceries() {
    const [groceries, setGroceries] = useState([]);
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
        const fetchGrocery = async () => {
            try {
                const response = await fetch('http://localhost:3000/products/groceries');
                const data = await response.json();
                if (response.ok) {
                    const groceryArray = Array.isArray(data) ? data : data.rows;
                    setGroceries(groceryArray);
                } else {
                    console.error('Data received is not an array', data)
                }
            } catch (error) {
                console.error('failed to load image', error);
            }
        };
        fetchGrocery();
    }, []);


    return (
        <div className='shoe-container'>
            {groceries.map((grocery, index) => (
                <div key={grocery.id || index} className='shoe' >

                    <img src={grocery.image_url} alt={index} className='image' />
                    <h3>{grocery.name}</h3>
                    <h3>{grocery.description}</h3>
                    <h3>{grocery.price}</h3>
                    <h3>stock:</h3>
                    <h3>{grocery.stock}</h3>

                    <div className="card-actions">
                        <img onClick={() => handleCart(grocery.id)} src="/shopcart.png" alt="Add to cart" />
                        <img onClick={() => handleBuy(grocery.id)} src="/shopbag.png" alt="Buy now" />
                    </div>
                </div>
            )
            )}
        </div>

    )
}
export default Groceries;