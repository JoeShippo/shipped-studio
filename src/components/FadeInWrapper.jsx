import { motion } from 'framer-motion';

export default function FadeInWrapper({
  children,
  delay = 0,
  direction = 'up',
  fullWidth = false,
  trigger = 'scroll', // "scroll" or "load"
}) {
  const variants = {
    hidden: {
      opacity: 0,
      x: direction === 'left' ? -50 : direction === 'right' ? 50 : 0,
      y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className={fullWidth ? 'w-full' : ''}
      initial="hidden"
      animate={trigger === 'load' ? 'visible' : undefined}
      whileInView={trigger === 'scroll' ? 'visible' : undefined}
      viewport={trigger === 'scroll' ? { once: true, amount: 0.2 } : undefined}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
