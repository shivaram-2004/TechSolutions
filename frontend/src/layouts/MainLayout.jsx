import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {

  const location = useLocation();

  const hideNavbarRoutes = ["/login", "/register"];

  const hideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <div>

      {!hideNavbar && <Navbar />}

      <Outlet />

      {!hideNavbar && <Footer />}

    </div>
  );

}

export default MainLayout;