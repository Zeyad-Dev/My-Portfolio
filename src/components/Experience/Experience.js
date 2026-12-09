import "./Experience.css";
import { motion } from "framer-motion";
import { skillGroups, experienceData, educationData } from "../Data/cvData";

function Experience() {
  return (
    <motion.div
      className="experience"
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
        <h2>Skills</h2>
        <div className="skills">
          {skillGroups.map(function (group) {
            return (
              <div className="skill-group" key={group.id}>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map(function (skill) {
                    return <li key={skill}>{skill}</li>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <h2>Experience</h2>
        <div className="timeline">
          {experienceData.map(function (job) {
            return (
              <div className="item" key={job.id}>
                <div className="item-head">
                  <h3>
                    {job.role} <span className="company">{job.company}</span>
                  </h3>
                  <span className="period">{job.period}</span>
                </div>
                <ul className="bullets">
                  {job.bullets.map(function (bullet) {
                    return <li key={bullet}>{bullet}</li>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <h2>Education</h2>
        <div className="timeline">
          {educationData.map(function (item) {
            return (
              <div className="item" key={item.id}>
                <div className="item-head">
                  <h3>
                    {item.degree} <span className="company">{item.school}</span>
                  </h3>
                  <span className="period">{item.period}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default Experience;
