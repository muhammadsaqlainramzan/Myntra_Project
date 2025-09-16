import {configureStore } from "@reduxjs/toolkit";
import itemsSlice from "./ItemsSlice";
import fetchStatusSlice from "./fetchStatusSlice";
import bagSlice from "./BagSlice";

const Store=configureStore({
             reducer:{items:itemsSlice.reducer,
                      fetchStatus:fetchStatusSlice.reducer,
                      bag:bagSlice.reducer,
                     }})  
  
export default Store;
