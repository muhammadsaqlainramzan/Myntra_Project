import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";
import FetchItems from "../Components/FetchItems";
import { useSelector } from "react-redux";
import LoadingSpinner from "../Components/Loading Spinner";
function App() {
  const fetchStatus=useSelector((Store)=>(Store.fetchStatus));
  return (
    <>
    <Header></Header>
    <FetchItems></FetchItems>
     {fetchStatus.currentlyFetching?<LoadingSpinner></LoadingSpinner>:<Outlet></Outlet>}
    <Footer></Footer>
    </>
  )
}

export default App
