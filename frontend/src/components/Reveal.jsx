import { motion } from 'framer-motion';

const variantsMap = {
  fadeIn: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  blurReveal: {
    hidden: { opacity: 0, filter: 'blur(12px)', y: 16 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
};

/**
 * Reveal — animates children into view once, the moment they enter the viewport.
 * <Reveal type="slideLeft" delay={0.1}>...</Reveal>
 */
export default function Reveal({
  children,
  type = 'fadeIn',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  amount = 0.2,
  as: Component = motion.div,
}) {
  const variants = variantsMap[type] || variantsMap.fadeIn;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ duration, delay, ease: [0.16, 0.84, 0.44, 1] }}
    >
      {children}
    </Component>
  );
}

/**
 * StaggerGroup — wraps a list of children and staggers their entrance.
 */
export function StaggerGroup({ children, className = '', stagger = 0.1, once = true, amount = 0.15 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', type = 'fadeIn' }) {
  const variants = variantsMap[type] || variantsMap.fadeIn;
  return (
    <motion.div className={className} variants={variants} transition={{ duration: 0.6, ease: [0.16, 0.84, 0.44, 1] }}>
      {children}
    </motion.div>
  );
}
