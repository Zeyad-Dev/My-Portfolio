import "./Home.css";
import profile from "../../assets/Home/sample.jpg";
import cv from "../../assets/Home/Zeyad Mohsen.pdf";
import { motion } from "framer-motion";
function Home() {
  return (
    <motion.div
      className="home"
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
        <div className="content">
          <div className="text">
            <p>Hi, my name is </p>
            <h1>Zeyad Mohsen</h1>
            <p>Junior Software Engineer</p>
            <p>
              I build backend services with Node.js, Express and MongoDB, and
              frontend interfaces with React. Computer Science graduate from
              Cairo University, based in Giza, Egypt.
            </p>
            <div className="actions">
              <a href={cv} className="cv" download>
                Download my CV
              </a>
              <a
                href="https://github.com/Zeyad-Dev"
                className="cv"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="profile">
            <img src={profile} alt="Zeyad Mohsen" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
export default Home;
