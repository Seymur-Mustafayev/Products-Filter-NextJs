'use client'
const { createContext, useReducer } = require("react");


export const StoreContext = createContext()

const initialState = {
    products: [],
    totalProducts:0,
    changed:false
}

function Reducer(state, action) {
    if (action.type === 'ADD_ITEM') {
      
      const { id, quantity: initialQuantity } = action.payload;
  
      
      const newTotalProducts = state.totalProducts + (initialQuantity || 1); 
      
      const selectedItemIndex = state.products.findIndex(item => item.id === id);
      
      if (selectedItemIndex !== -1) {
    
        const updatedItems = [...state.products];
        const selectedItem = updatedItems[selectedItemIndex];
        
        const newQuantity = selectedItem.quantity +1;
        const updatedItem = { ...selectedItem, quantity: newQuantity };
        updatedItems[selectedItemIndex] = updatedItem;
  
        return { ...state, products: updatedItems, totalProducts: newTotalProducts ,  changed: true};
        
      } else {
        
        const updatedItem = { ...action.payload, quantity: initialQuantity || 1 };
        
        return { 
            ...state, 
            products: [...state.products, updatedItem],
            totalProducts: newTotalProducts ,
            changed: true
        };
      }
    }
  
    if (action.type === 'DECREASE_ITEM') {
      const id = action.payload;
      const updatedItems = [...state.products];
      const index = updatedItems.findIndex(item => item.id === id);
  
      if (index === -1) return state;
  
      const selectedItem = updatedItems[index];
  
      if (selectedItem.quantity === 1) {

        const filteredItems = updatedItems.filter(item => item.id !== id);
        
        return {
          ...state,
          products: filteredItems,
          totalProducts: state.totalProducts - 1 
        };
      } else {
       
        const newItem = {
          ...selectedItem,
          quantity: selectedItem.quantity - 1
        };
        
        updatedItems[index] = newItem;
  
        return {
          ...state,
          products: updatedItems,
          totalProducts: state.totalProducts - 1
        };
      }
    }
  
    if (action.type === 'REMOVE_ITEM') {
      const idToRemove = action.payload;
      const itemToRemove = state.products.find(item => item.id === idToRemove);
      
     
      if (!itemToRemove) return state; 
      
     
      const newTotalProducts = state.totalProducts - itemToRemove.quantity;
      
      
      const updatedProducts = state.products.filter(item => item.id !== idToRemove);
  
      return {
        ...state,
        products: updatedProducts,
        totalProducts: newTotalProducts

      };
    }
  
    return state;
  }



  export default function StoreContextProvider({ children }) {
    const [state, dispatch] = useReducer(Reducer, initialState);


    function addItem(item) {
        dispatch({ type: 'ADD_ITEM', payload: item })
    }
    function decreaseItem(id) {
        dispatch({ type: 'DECREASE_ITEM', payload: id })
    }
    function removeItem(id) {
        dispatch({ type: 'REMOVE_ITEM', payload: id }) 
    }

    const storeCtx = {
        products: state.products,
        cartTotal: state.totalProducts, 
        addItem, removeItem, decreaseItem,
        changed:state.changed

    }

    return <StoreContext.Provider value={storeCtx}>{children}</StoreContext.Provider>

}