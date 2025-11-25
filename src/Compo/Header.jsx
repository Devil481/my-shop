import React from 'react'
import './Header.css'
import Cart from './Cart'
import { useDispatch } from 'react-redux'
import { removeAllItem } from '../redux/slice'
import { NavLink } from 'react-router-dom'

const Header = () => {
    const dispatch = useDispatch();
    return (
        <div>
            <header>
                <div className="logo">MyShop</div>
                <nav>
                    <ul>
                        <li><NavLink to='/'>Home</NavLink></li>
                        <li><NavLink to='/products'>Products</NavLink></li>
                    </ul>
                </nav>
                <Cart/>
                {/* <button className="BN"
                 onClick={()=>dispatch(removeAllItem(1))} >
                Clear Cart</button> */}
            </header>
        </div>
    )
}

export default Header