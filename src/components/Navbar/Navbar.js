import { html } from "../../index";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SpecialLink from "./SpecialLink";
import { link1, link2, link3, link4 } from "./LinksText";
import logo from "../../assets/navbar/logo.png";
import logo2 from "../../assets/navbar/logo2.png";
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { changeState } from "../../rtk/navbarSlice";

const links = [link1, link2, link3, link4];

function Navbar() {
  const location = useLocation();
  const navbarState = useSelector((state) => state.navbar);
  const dispatch = useDispatch();
  const [isNight, setIsNight] = useState();
  const segment = location.pathname.split("/")[1];
  const activeLink = segment === "" || segment === "Home" ? link1 : segment;
  const handleClick = (e) => {
    e.preventDefault();
    dispatch(changeState(false));
    if (location.pathname === "/") {
      window.scrollTo(0, 0);
    }
  };
  const handleNightMood = () => {
    setIsNight(!isNight);
    html.classList.toggle("light");
    if (html.classList.contains("light")) {
      localStorage.setItem("mode", "light");
      localStorage.setItem("isNight", true);
    } else {
      localStorage.setItem("mode", "night");
      localStorage.setItem("isNight", false);
    }
  };
  useEffect(() => {
    if (localStorage.getItem("isNight")) {
      setIsNight(JSON.parse(localStorage.getItem("isNight")));
    }
  }, []);

  return (
    <header>
      <div className="container">
        <div className="logo">
          <Link to="/" onClick={handleClick}>
            <img src={isNight ? logo2 : logo} alt="logo" />
          </Link>
        </div>
        <nav>
          <FontAwesomeIcon
            icon={faBars}
            className="bars-icon"
            aria-label="Open menu"
            onClick={() => {
              dispatch(changeState(!navbarState));
            }}
          />
          <ul className={navbarState ? "active-bars" : null}>
            {links.map(function (title) {
              return (
                <li key={title}>
                  <SpecialLink
                    isActive={activeLink === title}
                    title={title}
                    onNavigate={() => dispatch(changeState(false))}
                  />
                </li>
              );
            })}
          </ul>
        </nav>
        <FontAwesomeIcon
          className={isNight ? "night" : "light"}
          icon={isNight ? faMoon : faSun}
          aria-label="Toggle theme"
          onClick={handleNightMood}
        />
      </div>
    </header>
  );
}

export default Navbar;
