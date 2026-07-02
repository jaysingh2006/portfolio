const heroData = {
  greeting: "Hello, I'm",

  name: "Jay Singh Rajpurohit",

  role: "AWS Cloud Engineer",

  description:
    "AWS Cloud & Linux enthusiast with hands-on experience in EC2, VPC, IAM, Auto Scaling, ALB and CloudWatch. Passionate about building secure, scalable cloud infrastructure and continuously learning Docker, DevOps and modern cloud technologies.",

  image: "/hero.jpeg",

  resume: "/resume.pdf",

  buttons: [
    {
      text: "Download Resume",
      link: "/resume.pdf",
      type: "primary",
      download: true,
    },

    {
      text: "View Resume",
      link: "/resume.pdf",
      type: "secondary",
      target: "_blank",
    },

    {
      text: "View Projects",
      link: "#projects",
      type: "outline",
    },
  ],

  stats: [
    {
      number: "2+",
      label: "AWS Certifications",
    },

    {
      number: "30+",
      label: "Project Screenshots",
    },

    {
      number: "1",
      label: "Cloud Internship",
    },

    {
      number: "100%",
      label: "Hands-on Practice",
    },
  ],
};

export default heroData;