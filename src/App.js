import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import AnimationComponents from "./components/AinmationComponents";
import SocialRail from "./components/Social/SocialRail";
import { useEffect, useRef } from "react";
import { html } from "./index";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { changeState } from "./rtk/navbarSlice";
function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  useEffect(() => {
    if (localStorage.getItem("mode") === "light") {
      html.classList.add("light");
    } else {
      html.classList.remove("light");
    }
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [pathname]);
  return (
    <div
      className="app"
      onClick={(e) => {
        if (e.target.tagName !== "svg" && e.target.tagName !== "path") {
          dispatch(changeState(false));
        }
      }}
    >
      <Navbar />
      <div className="app-main" ref={mainRef}>
        <AnimationComponents />
      </div>
      <SocialRail />
    </div>
  );
}

export default App;
