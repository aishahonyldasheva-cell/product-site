import { Routes, Route } from "react-router-dom";
import Header from "../header/header";
import Footer from "../footer/Footer";
import Home from "../pages/Home";
import Customers from "../pages/Customers";
import Pricing from "../pages/Pricing";
import Resources from "../pages/Resources";

export default function App() {
    return (
        <>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/customers" element={<Customers />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/resources" element={<Resources />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}