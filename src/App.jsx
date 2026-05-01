import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import CarsCatalog from "./pages/CarsCatalog.jsx";
import CarDetails from "./pages/CarDetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="vr-shell">
        <Navbar />
        <div className="vr-shell-main">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/about" element={<About />} /> */}
            <Route path="/cars" element={<CarsCatalog />} />
            <Route path="/cars/:id" element={<CarDetails />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
