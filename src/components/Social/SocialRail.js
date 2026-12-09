import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialLinks } from "../Data/socialData";
import "./SocialRail.css";

function SocialRail() {
  return (
    <nav className="social-rail" aria-label="Social accounts">
      <ul>
        {socialLinks.map(function (social) {
          const isMail = social.href.indexOf("mailto:") === 0;
          return (
            <li key={social.key}>
              <a
                href={social.href}
                aria-label={social.name}
                data-label={social.name}
                {...(isMail ? {} : { target: "_blank", rel: "noreferrer" })}
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            </li>
          );
        })}
      </ul>
      <span className="social-rail-line" aria-hidden="true" />
    </nav>
  );
}

export default SocialRail;
