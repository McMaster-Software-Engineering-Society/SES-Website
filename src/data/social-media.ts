import { FaInstagram } from "@react-icons/all-files/fa/FaInstagram";
import { FaFacebook } from "@react-icons/all-files/fa/FaFacebook";
import { FaXTwitter } from "@react-icons/all-files/fa6/FaXTwitter";
import { IoMailOutline } from "@react-icons/all-files/io5/IoMailOutline";
import { SiLinktree } from "@react-icons/all-files/si/SiLinktree";
import type { ReactNode } from "react";

export const website = "https://ses.eng.mcmaster.ca/";
export const shortWebsite = "ses.eng.mcmaster.ca";
export const email = "macsoftwareengsociety@gmail.com";
export const instagramUrl = "https://www.instagram.com/mcmaster_ses/";
export const instagramHandle = "@mcmaster_ses";
export const linktreeUrl = "https://linktr.ee/mcmaster_ses";
export const githubUrl =
  "https://github.com/McMaster-Software-Engineering-Society";
export const mailingAddress = "1280 Main St W, Hamilton, ON, L8S 4l8";
export const mcmasterGoogleMaps = "https://maps.app.goo.gl/eeXMBnELVbtoj94M9";

export const socialMedia: {
  platform: string;
  icon: ReactNode;
  url: string;
}[] = [
  {
    platform: "Instagram",
    icon: FaInstagram,
    url: instagramUrl,
  },
  {
    platform: "Facebook",
    icon: FaFacebook,
    url: "https://www.facebook.com/McMasterSEC/",
  },
  {
    platform: "X",
    icon: FaXTwitter,
    url: "https://x.com/SES_McMaster",
  },
  {
    platform: "Linktree",
    icon: SiLinktree,
    url: linktreeUrl,
  },
  {
    platform: "Email",
    icon: IoMailOutline,
    url: `mailto:${email}`,
  },
];
