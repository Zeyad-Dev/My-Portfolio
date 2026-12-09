import { useState } from "react";
import SpecialFilter from "./Filter/SpecialFilter";
import "./Work.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { projectsData } from "../Data/projectsData";
import { motion } from "framer-motion";

const filters = ["All", "React", "JS"];

function Work() {
  const [active, setActive] = useState("All");
  const [activeFilter, setActiveFilter] = useState(false);
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
  const handleFilter = (cat) => {
    setActive(cat);
    setFilteredProjects(
      cat === "All"
        ? projectsData
        : projectsData.filter((project) => {
            return project.cat === cat;
          })
    );
  };
  const navigate = useNavigate();
  const handleDetails = (key) => {
    navigate(`/Work/projects/${key}`, { replace: false });
  };
  return (
    <motion.div
      className="work"
      initial={{
        x: "-100vw",
      }}
      animate={{
        x: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      exit={{
        y: "-100vh",
      }}
    >
      <div className="container">
        <h1>My Projects</h1>
        <div className="filter">
          <FontAwesomeIcon
            icon={faFilter}
            className="filter-icon"
            onClick={() => setActiveFilter(!activeFilter)}
          />
          <ul className={activeFilter ? "active" : null}>
            {filters.map(function (cat) {
              return (
                <li key={cat} onClick={() => handleFilter(cat)}>
                  <SpecialFilter isActive={active === cat} title={cat} />
                </li>
              );
            })}
          </ul>
        </div>
        <div className="main-content">
          {filteredProjects.map(function (project) {
            return (
              <div className="box" key={project.id}>
                <div className="cover">
                  <span className="cover-name">{project.name}</span>
                  <span className="cover-meta">{project.date}</span>
                </div>
                <h2>{project.name}</h2>
                <p className="description">{project.description}</p>
                <ul className="tech">
                  {project.tech.map(function (item) {
                    return <li key={item}>{item}</li>;
                  })}
                </ul>
                <div className="options">
                  <button onClick={() => handleDetails(project.id)}>
                    Details
                  </button>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  )}
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    Code
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
export default Work;
