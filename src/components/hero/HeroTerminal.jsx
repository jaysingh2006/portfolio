import { motion } from "framer-motion";

const terminalLines = [
  {
    prompt: "$",
    command: "whoami",
    output: "Jay Singh Rajpurohit",
  },
  {
    prompt: "$",
    command: "role",
    output: "AWS Cloud & DevOps Engineer",
  },
  {
    prompt: "$",
    command: "location",
    output: "Bikaner, Rajasthan, India",
  },
  {
    prompt: "$",
    command: "skills",
    output:
      "AWS • EC2 • IAM • VPC • ALB • Auto Scaling • CloudWatch • Linux • Git • Docker (Learning)",
  },
  {
    prompt: "$",
    command: "certifications",
    output:
      "AWS Cloud Practitioner Essentials • CDTS AWS Internship",
  },
  {
    prompt: "$",
    command: "project",
    output:
      "Production Ready AWS Auto Scaling Infrastructure",
  },
  {
    prompt: "$",
    command: "status",
    output: "🟢 Available for Internship & Full-Time Opportunities",
  },
];

export default function HeroTerminal() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mt-12 overflow-hidden rounded-3xl border border-gray-700 bg-[#0F172A] shadow-2xl"
    >
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-700 bg-[#111827] px-6 py-4">

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <span className="font-mono text-sm text-gray-400">
          jay@aws-cloud-terminal
        </span>

      </div>

      {/* Body */}

      <div className="space-y-5 p-6 font-mono text-sm md:text-base">

        {terminalLines.map((line, index) => (
          <motion.div
            key={line.command}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.35,
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-emerald-400">
                {line.prompt}
              </span>

              <span className="text-sky-400">
                {line.command}
              </span>
            </div>

            <div className="mt-2 pl-6 leading-7 text-gray-300">
              {line.output}
            </div>
          </motion.div>
        ))}

        <motion.div
          animate={{
            opacity: [1, 0, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
          className="mt-5 flex items-center text-emerald-400"
        >
          <span>$</span>

          <span className="ml-2 inline-block h-5 w-[2px] bg-emerald-400" />
        </motion.div>

      </div>
    </motion.div>
  );
}