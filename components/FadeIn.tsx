"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
};

export default function FadeIn({
  children
}: Props) {

  return (

    <motion.div

      initial={{
        opacity:0,
        y:80
      }}

      whileInView={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.8
      }}

      viewport={{
        once:true
      }}
    >

      {children}

    </motion.div>

  );
}