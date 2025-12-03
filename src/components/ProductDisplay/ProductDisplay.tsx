import type { ProductDisplayProps } from '../../types';
// import { Product } from '../../types';

const ProductDisplay = ({
    product,
    showDescription,
    showStockStatus,
    onAddToCart,
    children
} : ProductDisplayProps) => {
    return (
        <>
            <div className='product__card--wrapper'>
                <img className='product__card--img' src={product.imageUrl} alt="" />
                <div className='product__card--info'>
                    <div className='card--info'>
                        <h2 className='card--title'>{product.name}</h2>
                        <h2 className='card--sub-title'>${product.price}</h2>
                        {showDescription && <p className='card--desc'>{product.description}</p> }
                        {showStockStatus && product.inStock ? <h3 className={`card__status-${product.inStock}`}>In Stock </h3> : <h3 className={`card__status-${product.inStock}`}>Out of Stock</h3> }
                    </div>
             
                    <button onClick={() =>{ if(onAddToCart){onAddToCart(product.id)}}} id={product.id} className='product__card--btn'>Add to Cart</button>
                </div>

            </div>
        </>
    );
}

export default ProductDisplay;
