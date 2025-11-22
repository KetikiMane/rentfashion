import React from 'react'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from './pages/Login';
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import './App.css';
import Layout from './components/Layout';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Layout />} >
           <Route path="/login" element={<Login />} />
          <Route index element={<Home />} />
          <Route path="/shop" element={<Shop />} />
           <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
