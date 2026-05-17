'use client';
import { motion } from 'framer-motion';

export default function Card({ children, className = '' }) {
  return <motion.div whileHover={{ y: -3 }} className={`glass rounded-2xl p-5 ${className}`}>{children}</motion.div>;
}
