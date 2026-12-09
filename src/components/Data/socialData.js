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
    rail: false,
    contactLabel: "Zeyad-Dev",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    label: "linkedin.com/in/zeyad-mohsen-155a84326",
    href: "https://www.linkedin.com/in/zeyad-mohsen-155a84326",
    icon: faLinkedinIn,
    rail: false,
    contactLabel: "LinkedIn account",
  },
  {
    key: "facebook",
    name: "Facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1D3vUAh4CY/",
    icon: faFacebookF,
    rail: true,
    contactLabel: "Facebook",
  },
  {
    key: "instagram",
    name: "Instagram",
    label: "Instagram",
    href: "https://www.instagram.com/ziadmohsenofficial",
    icon: faInstagram,
    rail: true,
    contactLabel: "Instagram",
  },
  {
    key: "whatsapp",
    name: "WhatsApp",
    label: "WhatsApp",
    href: "https://wa.me/201110017230",
    icon: faWhatsapp,
    rail: true,
    contactLabel: "WhatsApp",
  },
  {
    key: "email",
    name: "Email",
    label: "ziad.mohsen557@gmail.com",
    href: "mailto:ziad.mohsen557@gmail.com",
    icon: faEnvelope,
    rail: false,
    contactLabel: "Mail me",
  },
];

// Accounts shown in the fixed rail/dock. GitHub, email and LinkedIn live on
// the Contact page instead, so they are not repeated here.
export const railLinks = socialLinks.filter(function (social) {
  return social.rail;
});

// Order used on the Contact page.
export const contactOrder = ["email", "github", "linkedin"];
