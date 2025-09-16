import { createSlice } from "@reduxjs/toolkit";

const itemsSlice=createSlice({name:"items",initialState:[],
                             reducers:{
                                      addInitialItems:(Store,action)=>{
                                         return action.payload;
                                      }
                                       
            }});

export const itemActions=itemsSlice.actions; 
export default itemsSlice;           