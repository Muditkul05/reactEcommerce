import './category.css';
import { Link } from 'react-router-dom';
function Category () {
    return(
        <div className="products-container">
            <div className="shoes">
            <Link to={'/shoes'}>
            <img src="/sneakerscategory.png" className='shoeimg'/>
                <h4>Shoes</h4>
            </Link>
            </div>
            <div className='electronics'>
                <Link to={'/electronics'}>
                <img src="/eleccategory.png"  className='elecimg'/>
                <h4>Electronics</h4>
                </Link>
            </div>
            <div className='grocery'>
                <Link to={'/groceries'}>
                <img src="/grocerycategory.png" className='groimg'/>
                <h4>Groceries</h4>
                </Link>
            </div>
            <div className='clothes'>
                <Link to={'/clothes'}>
                <img src="/clothescategory.png"  className='cloimg'/>
                <h4>Clothes</h4>
                </Link>
            </div>
        </div>
    )
}
export default Category;