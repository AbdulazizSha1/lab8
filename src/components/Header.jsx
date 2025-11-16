import {BrowserRouter, Routes, Route, Link } from "react-router";

export default function Header() {
    return (
        <>
            <div className="header">
                <h1>Lab 8 React</h1>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

            </div>
        </>
    )
}
