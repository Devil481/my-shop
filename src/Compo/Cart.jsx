import React from 'react'
import cartImg from '../assets/trolley.png'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom';
let count = 0;
const Cart = () => {

    const cartSelector = useSelector((state) =>state.cart.items)
    console.log(cartSelector);
    
    return (
        <div>
            <div className='cart'>
              <NavLink to='/cart'>
                <img src={cartImg} alt="" className='cart-icon' />
                <span className='class-count'>{cartSelector.length?cartSelector.length:0}</span>
              </NavLink>
            </div>
        </div>
    )
}

export default Cart