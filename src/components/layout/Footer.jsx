import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="footer"><div className="footer-grid">
    <div><div className="brand footer-brand"><span className="brand-mark">M</span><span>MAHADEV <small>GARMENTS</small></span></div><p>Everyday fashion for the whole family. Discover styles you will love.</p></div>
    <div><h4>SHOP</h4><Link to="/products?group=Men">Men</Link><Link to="/products?group=Women">Women</Link><Link to="/products?group=Kids">Kids</Link></div>
    <div><h4>HELP</h4><Link to="/orders">My orders</Link><Link to="/cart">Shopping bag</Link><a href="mailto:hello@mahadevgarments.in">Contact us</a></div>
    <div><h4>VISIT OUR STORE</h4><p>For local customers, visit Mahadev Garments to explore the latest collection.</p></div>
  </div><div className="footer-bottom">© {new Date().getFullYear()} Mahadev Garments. All rights reserved.</div></footer>;
}
