import { useState } from 'react';
import { useEffect } from 'react';
import './shoes.css';
function Clothes() {
    const [clothes, setClothes] = useState([]);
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
        const fetchCloth = async () => {
            try {
                const response = await fetch('http://localhost:3000/products/clothes');
                const data = await response.json();
                if (response.ok) {
                    const clothArray = Array.isArray(data) ? data : data.rows;
                    setClothes(clothArray);
                } else {
                    console.error('Data received is not an array', data)
                }
            } catch (error) {
                console.error('failed to load image', error);
            }
        };
        fetchCloth();
    }, []);
    return (
        <div className='shoe-container'>
            {clothes.map((cloth , index) => (
                <div key={cloth.id || index} className='shoe'>
                    
                        <img src={cloth.image_url} alt={index} className='image' />

                        <h3>{cloth.name}</h3>

                        <h3>{cloth.description}</h3>

                        <h3>{cloth.price}</h3>

                        <h3>stock:</h3>
                        <h3>{cloth.stock}</h3>
                        <div className="card-actions">
                            <img onClick={()=> handleCart(cloth.id)} src="/shopcart.png" alt="Add to cart" />
                            <img onClick={()=> handleBuy(cloth.id)} src="/shopbag.png" alt="Buy now" />
                        </div>
                    </div>
                    )
            )}
                </div>

            )
}
            export default Clothes;