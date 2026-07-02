const architectureData = {
  title: "AWS Architecture",

  subtitle:
    "High availability infrastructure designed and deployed during my AWS Cloud Internship using core AWS services.",

  flow: [
    {
      title: "Internet",
      icon: "🌐",
      color: "#38BDF8",
      description: "Users access the application over the internet.",
    },

    {
      title: "Application Load Balancer",
      icon: "⚖️",
      color: "#FF9900",
      description:
        "Distributes incoming traffic across multiple EC2 instances.",
    },

    {
      title: "Auto Scaling Group",
      icon: "📈",
      color: "#10B981",
      description:
        "Automatically launches or terminates EC2 instances based on demand.",
    },

    {
      title: "Amazon EC2",
      icon: "🖥️",
      color: "#A855F7",
      description:
        "Linux servers hosting the web application.",
    },

    {
      title: "Security Groups",
      icon: "🔒",
      color: "#F43F5E",
      description:
        "Firewall rules protecting cloud resources.",
    },

    {
      title: "Amazon VPC",
      icon: "☁️",
      color: "#06B6D4",
      description:
        "Secure virtual network for AWS infrastructure.",
    },

    {
      title: "CloudWatch",
      icon: "📊",
      color: "#FACC15",
      description:
        "Monitoring, metrics and alarms for AWS resources.",
    },
  ],

  features: [
    "High Availability",
    "Auto Scaling",
    "Load Balancing",
    "Cloud Monitoring",
    "Secure Networking",
    "Linux Servers",
  ],
};

export default architectureData;