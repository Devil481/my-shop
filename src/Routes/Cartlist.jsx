import React, { useEffect, useState } from 'react'
import { useSelector,useDispatch} from 'react-redux';
import { removeItem,removeAllItem } from '../redux/slice';
import './Cartlist.css'
import { useNavigate } from 'react-router-dom';
const Cartlist = () => {

  const dispatch = useDispatch()

  const cartSelector = useSelector((state) => state.cart.items)
  // console.log(cartSelector);
  const [cartItems,setCartItems] = useState(cartSelector)
  const manageQuantity = (id,q) =>{
    
    let quantity = parseInt(q)>1?parseInt(q):1
    const cartTempItems = cartSelector.map((item) =>{
      return item.id == id?
      {...item,quantity}:item
    })

    setCartItems(cartTempItems)
  }

  const navigate = useNavigate();

  useEffect(()=>{
    setCartItems(cartSelector)
  },[cartSelector])

  const handlePlaceHolder = () =>{
    localStorage.clear();
    dispatch(removeAllItem())
    alert("Order Placed");
    navigate("/")
  }

  return (
    <>
      <div className="cart-container">
        <div className='cart-header'>
          <h2>Your Cart Items</h2>
          <span className="cart-count">({cartItems.length} items)</span>
        </div>
        {cartItems.length > 0 ? cartItems.map((item) => (
            <div key={item.id} className='cart-item'>
              <div className="item-info">
                <img src={item.thumbnail} />
                <div className='item-details'>
                  <h4>{item.title}</h4>
                  <p>{item.brand}</p>
                </div>
              </div>
              <div className='item-action'>
                <div className='item-quantity'>
                  <input onChange={(e)=>manageQuantity(item.id,e.target.value)} value={item.quantity?item.quantity:1} type="number" placeholder='Enter Quantity' className='quantity'/>
                  <div>
                    <span className="price">
                      ${(item.quantity?item.price*item.quantity:item.price).toFixed(2)}
                      </span>
                    <button className='btn' onClick={()=>dispatch(removeItem(item))}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))
            :
            null
        }

        <div className="cart-footer">
          Total : ${(cartItems .reduce((sum, item) => item.quantity?sum + item.price*item.quantity:sum + item.price, 0)).toFixed(2)}
        </div>

        <button className='Place-btn' onClick={handlePlaceHolder}>Place Order</button>
      </div>
    </>
  )
}

export default Cartlist