import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Contact.css";
import { motion } from "framer-motion";
import { socialLinks, contactOrder } from "../Data/socialData";

const contacts = contactOrder
  .map((key) => socialLinks.find((social) => social.key === key))
  .filter(Boolean);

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
                key={contact.key}
                href={contact.href}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={contact.icon} />
                <span>{contact.contactLabel}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
export default Contact;
