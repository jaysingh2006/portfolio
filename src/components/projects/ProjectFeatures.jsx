import { motion } from "framer-motion";
import {
  CheckCircleIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const iconMap = {
  "Highly Available Architecture": (
    <ServerStackIcon className="h-5 w-5" />
  ),
  "Automatic EC2 Scaling": (
    <ChartBarIcon className="h-5 w-5" />
  ),
  "Application Load Balancer": (
    <ServerStackIcon className="h-5 w-5" />
  ),
  "CloudWatch Monitoring": (
    <ChartBarIcon className="h-5 w-5" />
  ),
  "Secure VPC Networking": (
    <ShieldCheckIcon className="h-5 w-5" />
  ),
  "Security Groups": (
    <ShieldCheckIcon className="h-5 w-5" />
  ),
  "IAM Roles & Policies": (
    <ShieldCheckIcon className="h-5 w-5" />
  ),
  "Linux Server Administration": (
    <ServerStackIcon className="h-5 w-5" />
  ),
};

export default function ProjectFeatures({ features }) {
  return (
    <div className="mt-10">
      <h4 className="mb-6 text-lg font-semibold text-[#38BDF8]">
        Key Features
      </h4>

      <div className="grid gap-4 md:grid-cols-2">
        {features.map((feature, index) => (
          <motion.div
            key={feature}
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.08,
            }}
            viewport={{
              once: true,
            }}
            whileHover={{
              y: -4,
            }}
            className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-gray-700
              bg-[#111827]/70
              p-4
              backdrop-blur-xl
              transition-all
              hover:border-[#38BDF8]
            "
          >
            <div className="rounded-xl bg-[#38BDF8]/10 p-3 text-[#38BDF8]">
              {iconMap[feature] || (
                <CheckCircleIcon className="h-5 w-5" />
              )}
            </div>

            <span className="text-gray-200">
              {feature}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}