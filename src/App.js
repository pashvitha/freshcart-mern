import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";
import Shop from "./pages/shop";
import Cart from "./pages/cart";
import Navbar from "./components/navbar";
const App=()=>{
    return(
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<Navigate to="/shop"/>}></Route>
            <Route path="/shop" element={<Shop />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
            <Route path="*" element={<h1>404 not found</h1>}></Route>
        </Routes>
        </BrowserRouter>
    )
}
export default App;
