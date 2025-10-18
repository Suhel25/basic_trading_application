import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./LandingPage/Navbar.jsx";
import Footer from "./LandingPage/Footer.jsx";
import HomePage from "./LandingPage/Home/HomePage.jsx";
import Signup from "./LandingPage/signup/Signup.jsx";
import About from './LandingPage/About/About.jsx';
import Products from './LandingPage/Products/Products.jsx';
import Pricing from "./LandingPage/Home/Pricing.jsx";
import Support from './LandingPage/support/SupportPage.jsx';


export default function App() {
  return (
       
    <BrowserRouter>
    <Navbar/>
       <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/support" element={<Support />} />
    </Routes>
      <Footer/>
    </BrowserRouter>
   

  );
}
