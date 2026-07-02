import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

const contactData = {
  title: "Contact Me",

  subtitle:
    "I'm actively looking for AWS Cloud, Linux Administration and DevOps opportunities. Feel free to connect with me for internships, freelance work or full-time roles.",

  contacts: [
    {
      icon: EnvelopeIcon,
      title: "Email",
      value: "jayrazzpurohiit@gmail.com",
      link: "mailto:jayrazzpurohiit@gmail.com",
      color: "#FF9900",
    },

    {
      icon: PhoneIcon,
      title: "Call",
      value: "+91 78785 89677",
      link: "tel:+917878589677",
      color: "#10B981",
    },

    {
      icon: ChatBubbleLeftRightIcon,
      title: "WhatsApp",
      value: "+91 78785 89677",
      link: "https://wa.me/917878589677",
      color: "#25D366",
    },

    {
      icon: MapPinIcon,
      title: "Location",
      value: "Bikaner, Rajasthan, India",
      link: "#",
      color: "#38BDF8",
    },
  ],

  socials: [
    {
      icon: CodeBracketIcon,
      title: "GitHub",
      username: "jaysingh2006",
      link: "https://github.com/jaysingh2006",
      color: "#ffffff",
    },

    {
      icon: ChatBubbleLeftRightIcon,
      title: "LinkedIn",
      username: "Jay Singh Rajpurohit",
      link: "https://linkedin.com/in/jay-singh-rajpurohit-600383418",
      color: "#0A66C2",
    },
  ],
};

export default contactData;