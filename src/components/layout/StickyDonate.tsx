"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export function StickyDonate() {
  const pathname = usePathname();

  if (pathname === "/donate") return null;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 lg:hidden"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
    >
      <Link href="/donate">
        <motion.div
          className="flex items-center gap-2 bg-gold text-navy px-5 py-3 rounded-full font-inter font-semibold text-sm shadow-xl animate-[donate-pulse_8s_ease-in-out_infinite]"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Flame className="w-4 h-4" />
          Donate
        </motion.div>
      </Link>
    </motion.div>
  );
}
