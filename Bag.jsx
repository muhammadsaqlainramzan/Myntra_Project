import BagSummary from "../Components/BagSummary";
import BagItem from "../Components/BagItem";
import { useSelector } from "react-redux";
function Bag(){

  const items=useSelector((Store)=>Store.items);
  const bag=useSelector((Store)=>Store.bag);
  const bagitems=items.filter(item=>bag.includes(item.id));

    return(
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
         {bagitems.map((items)=><BagItem item={items}></BagItem>)}
        </div>
        <BagSummary></BagSummary>
      </div>
    </main>
    );
}
export default Bag;