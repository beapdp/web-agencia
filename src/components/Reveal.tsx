"use client";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
}

export const Reveal = ({ children, direction = "up", delay = 0 }: Props) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      x: direction === "left" ? -50 : direction === "right" ? 50 : 0,
      y: direction === "up" ? 50 : 0 
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0 
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // Se activa siempre al entrar un 20%
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};