import {
  faGithub,
  faLinkedinIn,
  faFacebookF,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

// Single source of truth for the accounts shown on the site.
export const socialLinks = [
  {
    key: "github",
    name: "GitHub",
    label: "github.com/Zeyad-Dev",
    href: "https://github.com/Zeyad-Dev",
    icon: faGithub,
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    label: "linkedin.com/in/zeyad-mohsen-155a84326",
    href: "https://www.linkedin.com/in/zeyad-mohsen-155a84326",
    icon: faLinkedinIn,
  },
  {
    key: "facebook",
    name: "Facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1D3vUAh4CY/",
    icon: faFacebookF,
  },
  {
    key: "instagram",
    name: "Instagram",
    label: "Instagram",
    href: "https://www.instagram.com/ziadmohsenofficial",
    icon: faInstagram,
  },
  {
    key: "whatsapp",
    name: "WhatsApp",
    label: "WhatsApp",
    href: "https://wa.me/201110017230",
    icon: faWhatsapp,
  },
  {
    key: "email",
    name: "Email",
    label: "ziad.mohsen557@gmail.com",
    href: "mailto:ziad.mohsen557@gmail.com",
    icon: faEnvelope,
  },
];

// Order used on the Contact page.
export const contactOrder = ["email", "github", "linkedin"];
