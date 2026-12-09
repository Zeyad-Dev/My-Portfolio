import { useParams, Link } from "react-router-dom";
import { projectsData } from "../../Data/projectsData";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const project = projectsData.find(function (item) {
    return item.id === +id;
  });

  if (!project) {
    return (
      <div className="details">
        <div className="container">
          <div className="body">
            <h2>Project not found</h2>
            <Link to="/Work" className="back">
              Back to projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="details">
      <div className="container">
        <div className="body">
          <h2>Info</h2>
          <h2>{project.name}</h2>
          <p className="meta">
            {project.date} - Personal project
          </p>
          <p>{project.description}</p>
          <h3>Built with</h3>
          <ul className="tech">
            {project.tech.map(function (item) {
              return <li key={item}>{item}</li>;
            })}
          </ul>
          <a
            href={project.repo}
            className="repo"
            target="_blank"
            rel="noreferrer"
          >
            Code on GitHub
          </a>
          <Link to="/Work" className="back">
            Back to projects
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Details;
