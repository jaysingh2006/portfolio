import { motion } from "framer-motion";

export default function TerminalCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
      }}
      className="mt-10 w-full max-w-lg rounded-2xl border border-gray-700 bg-[#111827]/80 backdrop-blur-lg shadow-xl"
    >

      <div className="flex items-center gap-2 border-b border-gray-700 p-4">

        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />

        <span className="ml-3 text-sm text-gray-400">
          terminal
        </span>

      </div>

      <div className="space-y-3 p-5 font-mono text-sm">

        <p className="text-green-400">
          jay@aws-cloud:~$
        </p>

        <p className="text-white">
          aws ec2 describe-instances
        </p>

        <p className="text-[#38BDF8]">
          ✔ EC2 Running
        </p>

        <p className="text-[#38BDF8]">
          ✔ Auto Scaling Active
        </p>

        <p className="text-[#38BDF8]">
          ✔ Load Balancer Healthy
        </p>

        <p className="text-[#FF9900]">
          Status : Production Ready 🚀
        </p>

      </div>

    </motion.div>
  );
}