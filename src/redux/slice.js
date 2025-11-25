import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items:localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
}

const addtoCart = createSlice({
    name:'Cart',
    initialState,
    reducers:{
        addItem:(state,action)=>{
            // state.value+=1;
            console.log(action),
            state.items.push(action.payload),
            localStorage.setItem('cart',JSON.stringify(state.items))
    },
      removeItem:(state,action)=>{
        const cartData = state.items.filter(items => items.id!=action.payload.id);
        state.items = cartData;
        localStorage.setItem('cart',JSON.stringify(cartData))
    },
      removeAllItem:(state)=>{
            state.items=[];
    },
}
})

export const {addItem,removeItem,removeAllItem} = addtoCart.actions;
export default addtoCart.reducer