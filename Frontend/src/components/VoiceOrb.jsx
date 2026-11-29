import { motion } from "framer-motion";
import { AudioLines, LoaderCircle } from "lucide-react";

export default function VoiceOrb({ busy, onClick }) {
  return (
    <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
      {[0, 1, 2].map(index => (
        <motion.div
          key={index}
          className="absolute rounded-full border border-violet-500/30"
          style={{ width: 104, height: 104 }}
          animate={{
            scale: [1, 1.35, 1],
            opacity: [0.5, 0.1, 0.5]
          }}
          transition={{
            duration: 3,
            delay: index * 0.65,
            repeat: Infinity
          }}
        />
      ))}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        aria-label="Focus voice input"
        className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-violet-800 flex items-center justify-center shadow-[0_0_50px_#7c3aed55]"
      >
        {busy
          ? <LoaderCircle size={35} className="animate-spin" />
          : <AudioLines size={38} />
        }
      </motion.button>
    </div>
  );
}
