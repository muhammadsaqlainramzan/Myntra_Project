import { useSelector } from "react-redux";

function BagSummary(){
  const bag=useSelector((Store)=>Store.bag);
  const items = useSelector((store) => store.items);
  const bagItems=items.filter((item)=>bag.includes(item.id));
  
       let totalItem=bag.length;
       let totalMRP=0;
       let totalDiscount=0;
       const convenienceFee=100;
       let  finalPayment=0;

      bagItems.map((item)=>{
          totalMRP += item.original_price;
          totalDiscount+= item.original_price-item.current_price;
          finalPayment=totalMRP-totalDiscount+convenienceFee;
      }) 

    return(
         <div className="bag-summary">
          <div className="bag-details-container">
    <div className="price-header">PRICE DETAILS ({totalItem} Items) </div>
    <div className="price-item">
      <span className="price-item-tag">Total MRP</span>
      <span className="price-item-value">RS {totalMRP}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Discount on MRP</span>
      <span className="price-item-value priceDetail-base-discount">-RS {totalDiscount}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Convenience Fee</span>
      <span className="price-item-value">{convenienceFee}</span>
    </div>
    <hr/>
    <div className="price-footer">
      <span className="price-item-tag">Total Amount</span>
      <span className="price-item-value"> RS {finalPayment}</span>
    </div>
  </div>
  <button className="btn-place-order">
    <div className="css-xjhrni">PLACE ORDER</div>
  </button>
        </div>
    )
}
export default BagSummary;