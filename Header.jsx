import { FaShoppingBag } from "react-icons/fa";
import { ImHeart } from "react-icons/im";
import { BsPersonFillGear } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header(){
    const bag=useSelector((Store)=>Store.bag);
    return(
         <header>
        <div className="logo_container Click">
            <Link to="/"><img className="myntra_home" src="/images/myntra_logo.webp" alt="Myntra Home"></img></Link>
        </div>
        <nav className="nav_bar ">
            <a className="Click" href="#">Men</a>
            <a className="Click" href="#">Women</a>
            <a className="Click" href="#">Kids</a>
            <a className="Click" href="#">Home & Living</a>
            <a className="Click" href="#">Beauty</a>
            <a className="Click" href="#">Studio <sup>New</sup></a>
        </nav>
        <div className="search_bar">
            <span className="material-symbols-outlined search_icon">Search</span>
            <input className="search_input" placeholder="Search for products, brands and more"></input>
        </div>
        <div className="action_bar">
            <div className="action_container Click">
                <BsPersonFillGear size={"20"}/>
                <span className="action_name">Profile</span>
            </div>

            <div className="action_container Click">
                <ImHeart />
                <span className="action_name ">Wishlist</span>
            </div>

            <Link className="action_container Click" to="/bag">
                <FaShoppingBag />
                <span className="action_name">Bag</span>
                <span className="bag-item-count">{bag.length}</span>
            </Link>
        </div>
    </header>
    )
}
export default Header;