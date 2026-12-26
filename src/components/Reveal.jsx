import * as m from 'motion/react-m';

// One quiet entrance per section, played once.
export default function Reveal({ className, children }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  );
}
