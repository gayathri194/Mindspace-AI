import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Brain, Sparkles, Zap } from 'lucide-react';

const orbitIcons = [
  { Icon: Sparkles, size: 20, radius: 90, duration: 4, delay: 0 },
  { Icon: Zap, size: 18, radius: 90, duration: 4, delay: 1.3 },
  { Icon: Sparkles, size: 16, radius: 90, duration: 4, delay: 2.6 },
];

export default function LoadingAnimation() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [12, -12]), { stiffness: 80, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-12, 12]), { stiffness: 80, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-24 gap-10 relative"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background glow pulse */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <motion.div
          className="w-72 h-72 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 3D Brain icon with orbiting elements */}
      <motion.div
        className="relative"
        style={{
          perspective: 800,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer ring */}
        <motion.div
          className="absolute inset-[-20px] rounded-full border-2 border-purple-500/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner ring */}
        <motion.div
          className="absolute inset-[-8px] rounded-full border border-purple-400/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />

        {/* Orbiting icons */}
        {orbitIcons.map(({ Icon, size, radius, duration, delay }, i) => (
          <motion.div
            key={i}
            className="absolute text-purple-400/40"
            style={{
              top: '50%',
              left: '50%',
              marginTop: -size / 2,
              marginLeft: -size / 2,
            }}
            animate={{
              x: [
                Math.cos(0 + (i * Math.PI * 2) / 3) * radius,
                Math.cos(Math.PI + (i * Math.PI * 2) / 3) * radius,
                Math.cos(Math.PI * 2 + (i * Math.PI * 2) / 3) * radius,
              ],
              y: [
                Math.sin(0 + (i * Math.PI * 2) / 3) * radius,
                Math.sin(Math.PI + (i * Math.PI * 2) / 3) * radius,
                Math.sin(Math.PI * 2 + (i * Math.PI * 2) / 3) * radius,
              ],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{ duration, repeat: Infinity, delay, ease: 'linear' }}
          >
            <Icon style={{ width: size, height: size }} />
          </motion.div>
        ))}

        {/* Main brain icon */}
        <motion.div
          className="w-28 h-28 rounded-3xl bg-gradient-to-br from-purple-500/25 to-pink-500/15 flex items-center justify-center glow"
          animate={{
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          >
            <Brain className="w-14 h-14 text-purple-400" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Text */}
      <div className="flex flex-col items-center gap-3 relative z-10">
        <motion.h2
          className="text-2xl md:text-3xl text-purple-300 font-semibold tracking-wide"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Analyzing your thoughts...
        </motion.h2>
        <motion.p
          className="text-base text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Giving it a good think
        </motion.p>
      </div>

      {/* Bouncing dots — bigger */}
      <div className="flex gap-3">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 rounded-full bg-gradient-to-b from-purple-400 to-purple-600"
            animate={{
              y: [-8, 8, -8],
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>

      {/* Progress hint bar */}
      <div className="w-48 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '60%' }}
        />
      </div>
    </motion.div>
  );
}
