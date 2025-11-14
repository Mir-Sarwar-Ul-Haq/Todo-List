import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

const Layout = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-t to-cyan-300 via-blue-400 from-blue-600 flex flex-col overflow-x-hidden">
      <div className="shrink-0">
        <NavBar />
      </div>
      <div className="flex-1 flex justify-center items-center overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
