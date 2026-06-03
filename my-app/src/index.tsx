import "tachyons/css/tachyons.min.css"
import About from "./main/about"
import Contact from "./main/contact"
import Product from "./main/product"
import { Route,Routes } from "react-router-dom"
import Home from "./main/home"

const Index = () => {
    return (
        
        <div className="">
            <div>
      {/* Your Navbar stays here */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
    </div>
            
    )
}
export default Index