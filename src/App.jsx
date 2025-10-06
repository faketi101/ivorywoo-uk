import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
import Mission from "./components/Mission";
import Vision from "./components/Vision";
function App() {
  return (
    <div className="font-silka">
      <Header />
      <main>
        <Hero />
        <About />
        <Mission />
        <Vision />
        <WhyUs />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
