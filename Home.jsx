import HomeItems from "../Components/HomeItems";
import { useSelector } from "react-redux";
function Home(){
    const items=useSelector((store)=>store.items)
    return(
       <main>
        <div className="Hero_Section">
        </div>
        <div className="items-container">
        {items.map((item)=>
            <HomeItems key={item.id} item={item}></HomeItems>
            )}
        </div>
    </main>
    )
}
export default Home;