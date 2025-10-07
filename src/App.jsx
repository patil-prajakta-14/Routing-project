import React from "react";
import { Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Menu from "./Menu";
import Reservation from "./Reservation";
import Contact from "./Contact";

const App = () => {
    return (
        <section className="container"> 

            <nav className="site-nav py-3 border-bottom border-2 mb-5">
                <ul className="nav justify-content-center">
                    <li className="nav-item">
                        <Link className="nav-link fs-5" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link fs-5" to="/about">About</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link fs-5" to="/menu">Menu</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link fs-5" to="/reservation">Reservation</Link>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link fs-5" to="/contact">Contact</NavLink>
                    </li>
                </ul>
                <hr style={{ color: "white", fontSize: "5px" }}/>
            </nav>
            

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/reservation" element={<Reservation />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>

        </section>
    );
};

export default App;