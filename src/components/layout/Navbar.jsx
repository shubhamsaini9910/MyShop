import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, UserRound, LogOut, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate(`/products?search=${encodeURIComponent(query)}`); };
  return <header className="navbar">
    <div className="nav-inner">
      <Link to="/" className="brand"><span className="brand-mark">M</span><span>MAHADEV <small>GARMENTS</small></span></Link>
      <nav className="nav-links">
        <NavLink to="/products">All</NavLink><NavLink to="/products?group=Men">Men</NavLink><NavLink to="/products?group=Women">Women</NavLink><NavLink to="/products?group=Kids">Kids</NavLink>
      </nav>
      <form className="search-box" onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search for products"/></form>
      <div className="nav-actions">
        {user ? <><span className="welcome">Hi, {user.name?.split(" ")[0]}</span>{isAdmin && <Link to="/admin">Admin</Link>}<button className="icon-btn" title="Logout" onClick={logout}><LogOut size={19}/></button></> : <Link className="icon-link" to="/login"><UserRound size={20}/><span>Login</span></Link>}
        <Link className="icon-link cart-link" to="/cart"><ShoppingBag size={20}/><span>Bag</span><b>{count}</b></Link>
      </div>
    </div>
    <div className="mobile-nav"><Link to="/products">Shop all</Link><Link to="/products?group=Men">Men</Link><Link to="/products?group=Women">Women</Link><Link to="/products?group=Kids">Kids</Link></div>
  </header>;
}
