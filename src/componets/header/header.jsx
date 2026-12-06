import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/Group 190.svg";
import themeIcon from "../../assets/images/Frame.png";
import post1 from "../../assets/images/image bg.png";

export default function Header() {
    const [dark, setDark] = useState(false);

    const toggleTheme = () => {
        document.body.classList.toggle("dark");
        setDark(!dark);
    };

    return (
        <header className="header">
            <div className="container header__inner">
                <Link to="/" className="logo">
                    <img src={logo} alt="Product" />
                </Link>

                <nav className="nav">
                    <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Product</NavLink>
                    <NavLink to="/customers" className={({ isActive }) => (isActive ? "active" : "")}>Customers</NavLink>
                    <NavLink to="/pricing" className={({ isActive }) => (isActive ? "active" : "")}>Pricing</NavLink>
                    <NavLink to="/resources" className={({ isActive }) => (isActive ? "active" : "")}>Resources</NavLink>
                </nav>

                <div className="header__actions">
                    <button className="btn btn--outline">Sign In</button>
                    <button className="btn btn--green">Sign Up</button>
                    <button className="theme-btn" onClick={toggleTheme} aria-label="Theme">
                        <img src={themeIcon} alt="" />
                    </button>
                </div>
            </div>
        </header>
    );
}