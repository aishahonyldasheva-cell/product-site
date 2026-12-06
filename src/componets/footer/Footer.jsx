import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/Group 190.svg";
import fb from "../../assets/images/facebook.png";
import insta from "../../assets/images/instagram.png";
import tw from "../../assets/images/Group 1341.png";
import avatar from "../../assets/images/Avator.png";

const socials = [
    { href: "https://instagram.com", icon: insta, label: "Instagram" },
    { href: "https://facebook.com", icon: fb, label: "Facebook" },
    { href: "https://twitter.com", icon: tw, label: "Twitter" },
];

const resourceLinks = [
    { to: "/resources", label: "About Us" },
    { to: "/resources", label: "Blog" },
    { to: "/resources", label: "Contact" },
    { to: "/resources", label: "FAQ" },
];

const legalLinks = [
    { to: "/", label: "Disclaimer" },
    { to: "/", label: "Financing" },
    { to: "/", label: "Privacy Policy" },
    { to: "/", label: "Terms of Service" },
];

export default function Footer() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        // TODO: жөнөтүү логикасын бул жерге кошосуз
        console.log("Subscribed:", email);
        setEmail("");
    };

    return (
        <footer className="footer">
            <div className="container footer__inner">
                <div className="footer__brand">
                    <Link to="/">
                        <img className="footer__logo" src={logo} alt="Product" />
                    </Link>
                    <div className="footer__social">
                        {socials.map(({ href, icon, label }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                            >
                                <img src={icon} alt={label} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer__col">
                    <h5>Resources</h5>
                    <ul className="footer__links">
                        {resourceLinks.map(({ to, label }) => (
                            <li key={label}>
                                <Link to={to}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer__col">
                    <h5>Legal Stuff</h5>
                    <ul className="footer__links">
                        {legalLinks.map(({ to, label }) => (
                            <li key={label}>
                                <Link to={to}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <form className="footer__news" onSubmit={handleSubmit}>
                    <p className="footer__text">
                        Knowing you're always on the best energy deal.
                    </p>
                    <input
                        type="email"
                        aria-label="Email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn--green">
                        Sign up Now
                    </button>
                </form>
            </div>

            <p className="footer__copy">
                Made With Love By Figmaland. All Rights Reserved.
            </p>

            <div className="chat">
                <span className="chat__bubble">I can help you</span>
                <img className="chat__avatar" src={avatar} alt="Chat" />
            </div>
        </footer>
    );
}