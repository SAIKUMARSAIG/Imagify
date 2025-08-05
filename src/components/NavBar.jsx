import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { AppContext } from "../context/AppContext.jsx";

const Header = () => {
  const { user,setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();
  
  return (
    <header className="flex justify-between items-center py-4 px-10 bg-white shadow-md">
      <Link to="/">
        {/* <img src={assets.logo} className="w-28 sm:w-32 lg:w-40" alt="Logo" onClick={()=>navigate('/')} /> */}
        <img
          src={assets.logo}
          className="w-28 sm:w-32 lg:w-40"
          alt="Logo"
          onClick={() => {navigate("/")}}
        />
      </Link>
      <nav>
        {user ? (
          <div className="flex items-center text-center gap-5 sm:gap-3">
            <button
              className="flex gap-2 items-center bg-blue-100 px-3 py-3 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700 sm:gap-3"
              onClick={()=> navigate("/buy")}
            >
              <img src={assets.credit_star} className="w-5 justify-center"  />
              <p className="text-xs sm:text-sm font-medium text-gray-600">
                Credit Left : 50
              </p>
            </button>
            <p className="">Hi ,User</p>
            <div className="relative group">
              <img
                src={assets.profile_icon}
                className="w-10 drop-shadow"
                alt=""
              />
              <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10">
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                  <li className="py-1 px-2 cursor-pointer pr-10">LogOut</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-5">
            <p className="cursor-pointer" onClick={() => setShowLogin(true)}>
              Pricing
            </p>
            <button onClick={()=>setShowLogin(true)} className="px-10 w-20 py-2 bg-zinc-800 text-white items-center text-center justify-center sm:px-2 text-sm rounded-full">
              Login
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
