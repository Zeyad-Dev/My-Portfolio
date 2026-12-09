import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Contact.css";
import { motion } from "framer-motion";

const contacts = [
  {
    id: 1,
    label: "ziad.mohsen557@gmail.com",
    href: "mailto:ziad.mohsen557@gmail.com",
    icon: faEnvelope,
  },
  {
    id: 2,
    label: "github.com/Zeyad-Dev",
    href: "https://github.com/Zeyad-Dev",
    icon: faGithub,
  },
  {
    id: 3,
    label: "linkedin.com/in/zeyad-mohsen-155a84326",
    href: "https://www.linkedin.com/in/zeyad-mohsen-155a84326",
    icon: faLinkedinIn,
  },
];

function Contact() {
  return (
    <motion.div
      className="contact"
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
        <h2>Get in Touch</h2>
        <p className="lead">
          Open to junior software engineer roles. The fastest way to reach me is
          by email, and you can find my code and work history below.
        </p>
        <div className="links">
          {contacts.map(function (contact) {
            return (
              <a
                key={contact.id}
                href={contact.href}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={contact.icon} />
                <span>{contact.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
export default Contact;
