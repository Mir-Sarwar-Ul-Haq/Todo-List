import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className=" flex justify-center drop-shadow-xl shadow-blue-950 pt-3">
      <ul className="flex gap-10 items-center ">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-white px-2 text-white"
                : "px-2 text-white hover:border-b hover:border-white"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/completed"
            end
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-white px-2 text-white"
                : "px-2 text-white hover:border-b hover:border-white"
            }
          >
            Completed
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default NavBar;
