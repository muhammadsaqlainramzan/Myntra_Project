import { createSlice } from "@reduxjs/toolkit";

const fetchStatusSlice=createSlice({name:"fetchStatus",initialState:{fetchDone:false, currentlyFetching:true},
                             reducers:{
                                      markFetchingDone:(Store,action)=>{
                                         Store.fetchDone=true;
                                      },
                                      markFetchingStarted:(Store,action)=>{
                                         Store.currentlyFetching=true;
                                      },
                                      markFetchingFinished:(Store,action)=>{
                                         Store.currentlyFetching=false;
                                      }
                                       
            }});

export const fetchActions=fetchStatusSlice.actions; 
export default fetchStatusSlice;           