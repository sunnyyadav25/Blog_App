
import React, { useContext, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";

import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import Dashboard from "./Pages/Dashboard";
import UserContext from "./UserContext";
import CreateBlog from "./Pages/CreateBlog";
import BlogDetails from "./Pages/BlogDetails";

function App() {
    const { login, logout } = useContext(UserContext);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            let header = {
                Authorization: "Bearer " + token
            };

            axios.get("https://blog-server2-e29x.onrender.com/user/verify", {
                headers: header
            })
            .then((res) => {
                login(res.data.user);
            })
            .catch((error) => {
                console.log(error);
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                logout();
            });
        }
    }, []);

    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-blog" element={<CreateBlog />} />
                <Route path="/blog/:id" element={<BlogDetails />} />
            </Routes>
        </>
    );
}

export default App;
