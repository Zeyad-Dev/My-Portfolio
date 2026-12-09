import "./CV.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import cvFile from "../../assets/Home/Zeyad Mohsen.pdf";
import cvPage from "../../assets/CV/cv-page-1.png";

function CV() {
  return (
    <motion.div
      className="cv-page"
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
        <h2>My CV</h2>
        <p className="lead">
          A one page summary of my experience, skills and education.
        </p>
        <div className="cv-actions">
          <a
            href={cvFile}
            download="Zeyad Mohsen CV.pdf"
            className="cv-btn"
          >
            Download CV
          </a>
          <Link to="/Home" className="cv-btn">
            Back to Home
          </Link>
        </div>
        <div className="cv-sheet">
          <img src={cvPage} alt="Zeyad Mohsen CV" />
        </div>
      </div>
    </motion.div>
  );
}
export default CV;
