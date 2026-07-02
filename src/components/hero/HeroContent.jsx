import { motion } from "framer-motion";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -50,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.9,
      }}
      className="max-w-2xl"
    >
      {/* Badge */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="inline-flex items-center rounded-full border border-[#FF9900]/30 bg-[#FF9900]/10 px-5 py-2"
      >
        <span className="mr-2 h-2 w-2 rounded-full bg-green-400 animate-pulse" />

        <span className="text-sm font-medium text-[#FF9900]">
          Available for AWS Cloud & DevOps Opportunities
        </span>
      </motion.div>

      {/* Greeting */}

      <p className="mt-8 text-xl text-gray-400">
        Hello, I'm
      </p>

      {/* Name */}

      <h1 className="mt-3 text-5xl font-black leading-tight md:text-7xl">
        <span className="text-white">
          Jay Singh
        </span>

        <br />

        <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
          Rajpurohit
        </span>
      </h1>

      {/* Role */}

      <h2 className="mt-6 text-2xl font-bold text-[#38BDF8] md:text-3xl">
        AWS Cloud Engineer
      </h2>

      {/* Description */}

      <p className="mt-8 text-lg leading-8 text-gray-400">
        Passionate AWS Cloud Engineer with hands-on experience in
        Amazon EC2, Auto Scaling, Application Load Balancer,
        IAM, VPC, CloudWatch and Linux Administration.

        <br />
        <br />

        I enjoy building secure, scalable and highly available cloud
        infrastructure while continuously learning DevOps tools,
        Docker and modern cloud technologies.
      </p>

      {/* Buttons */}

      <HeroButtons />

      {/* Stats */}

      <div className="mt-14">
        <HeroStats />
      </div>
    </motion.div>
  );
}