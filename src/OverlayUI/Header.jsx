import { Logo } from "@pmndrs/branding";
import { AiOutlineShopping } from "react-icons/ai";
import { motion } from "framer-motion";

export const Header = () => (
  <motion.header
    initial={{ opacity: 0, y: -120 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ type: "spring", duration: 1.8, delay: 1 }}
  >
    <Logo width="40" height="40" />
    <AiOutlineShopping size="3em" />
  </motion.header>
);
