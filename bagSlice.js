import { createSlice } from "@reduxjs/toolkit";

const bagSlice=createSlice({name:"bag",initialState:[],
                             reducers:{
                                      addToBag:(Store,action)=>{
                                        Store.push(action.payload);
                                      },
                                      removeFromBag:(Store,action)=>{
                                        return Store.filter(itemID=>itemID !== action.payload);
                                      }
                                       
            }});

export const bagActions=bagSlice.actions; 
export default bagSlice;           