import React, { useEffect } from 'react'
import './Product.css'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem } from '../redux/slice'
import { fetchProducts } from '../redux/productSlice'

const Product = () => {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    const ProductSelector = useSelector((state) => state.products.items)
    console.log(ProductSelector);

    const cartSelector = useSelector((state) =>state.cart.items)

    return (
        <div>
            <div className='grid'>
                {
                    ProductSelector.length && ProductSelector.map((items) => (
                        <div className="card">
                            <img key={items.id} src={items.thumbnail} alt="" />
                            <div className="content">
                                <div className="title">{items.title}</div>
                                <div className="brand">{items.brand}</div>
                                <div className="price">{items.price}</div>
                                <div className="rating">{items.rating}</div>
                            </div>
                            {
                                cartSelector.find(cartItem => cartItem.id === items.id)?
                                <button className="remove-btn" onClick={()=>dispatch(removeItem(items))}>Remove From Cart</button>
                                :
                                <button className="add-btn" onClick={()=>dispatch(addItem(items))}>Add to Cart</button>
                            }
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Product

