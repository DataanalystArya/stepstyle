import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { getWhatsAppContactLink } from "../utils/helpers";

export default function WhatsAppFAB() {
  return (
    <motion.a
      href={getWhatsAppContactLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
      style={{ background: "oklch(0.72 0.185 143)" }}
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  );
}
