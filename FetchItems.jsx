import { useSelector ,useDispatch} from "react-redux";
import { useEffect } from "react";
import { fetchActions } from "../Store/fetchStatusSlice";
import { itemActions } from "../Store/ItemsSlice";
function FetchItems(){
    const fetchStatus=useSelector((Store)=>(Store.fetchStatus));
    const dispatch=useDispatch();

    useEffect(    function(){
        if(fetchStatus.fetchDone) return;

        const controller= new AbortController();
        const signal=controller.signal;

        dispatch(fetchActions.markFetchingStarted());
              fetch('http://localhost:8080/items',{signal})
              .then(res => res.json())
              .then(data=>{
                dispatch(fetchActions.markFetchingDone());
                dispatch(fetchActions.markFetchingFinished());
                dispatch(itemActions.addInitialItems(data.items))})
              .catch(() => {
                       dispatch(fetchActions.markFetchingFinished()); } )  // Even on error, stop loading
               return ()=>controller.abort;
              }, [fetchStatus]);

return(
    <div>
       {/* Fetch Done:{fetchStatus.fetchDone};
       Currently Fetching:{fetchStatus.currentlyFetching}; */}
    </div>
)
}
export default FetchItems;