import {Link,NavLink} from "react-router-dom"
import "../styles/navbar.css"
const Navbar=()=>{
    return(
        <nav className="navbar">
            <NavLink to="/shop" className="logo">Freshcarts</NavLink>
            <NavLink to="/shop" >Shop</NavLink>
            <NavLink to="/cart">cart</NavLink>
            
            <input type="text" placeholder="search groceries"/>
            
        </nav>
    )
}
export default Navbar;