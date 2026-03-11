import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import HeroPage from "./pages/HeroPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import WelcomePage from "./pages/WelcomePage";
import AboutPage from "./pages/AboutPage";
import ServicesSection from "./sections/ServicesSection";
import ContactPage from "./pages/ContactPage";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Pages WITH Navbar */}

        <Route element={<MainLayout/>}>

          <Route path="/" element={<HeroPage/>}/>
          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/services" element={<ServicesSection/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
          <Route path="/welcome" element={<WelcomePage/>}/>

        </Route>

        {/* Pages WITHOUT Navbar */}

        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>

      </Routes>

    </BrowserRouter>

  );

}

export default App;