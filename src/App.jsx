import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../src/pages/Home.jsx";
import ByCredit from "../src/pages/ByCredit.jsx";
import Result from "../src/pages/Result.jsx";
import Header from "../src/components/Header.jsx";
import NavBar from '../src/components/NavBar.jsx'
import Login from "./components/Login.jsx";
import { AppContext } from "./context/AppContext.jsx";

const App = () => {
  const {showLogin} = useContext(AppContext);
  return (
    <>
      <BrowserRouter>
        <NavBar />
        {showLogin && <Login />}
        <div className='px- sm:px-10 md:px-14 lg:px-28 
         min-h-screen bg-gradient-to-b from-teal-50 to-orange-50'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buy" element={<ByCredit />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
