import React from "react";
import Movies from "./components/Movies";
import Home from "./components/Home.js";
import { Routes, Route } from "react-router-dom";
import Amovie from "./components/Amovie.js";



function App() {
    // Assume isAuthis determined somehere in your app
    const isAuthenticated = true;
    return (
        <div>
           <h1 style={{ textAlign: "center" }}>🍿 Ma Collection de Films Senegalaise</h1>
            <Routes>

                <Route path='/' element={<Home />} />
                <Route path='/movies' element={<Movies />} />
                <Route path='/movies/:id' element={<Amovie />} />

            </Routes>


        </div>

    );
}

export default App;