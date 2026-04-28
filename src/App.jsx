import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { useState } from "react";
import Header from "./Header";
import Home from "./Home";
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

function RealPage() {
  return (
    <>
      <Header />
      <Home />
      <Projects />
      <About />
      <Contact/>
      <Footer/>
    </>
  );
}

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RealPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

