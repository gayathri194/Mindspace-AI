import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Heart, Shield } from 'lucide-react';

const moods = [
  { emoji: '😢', label: 'Awful', value: 1, color: 'from-blue-500/20 to-blue-600/10' },
  { emoji: '😟', label: 'Bad', value: 2, color: 'from-indigo-500/20 to-indigo-600/10' },
  { emoji: '😐', label: 'Okay', value: 3, color: 'from-purple-500/20 to-purple-600/10' },
  { emoji: '🙂', label: 'Good', value: 4, color: 'from-pink-500/20 to-pink-600/10' },
  { emoji: '😊', label: 'Great', value: 5, color: 'from-amber-500/20 to-amber-600/10' },
];

const floatingIcons = [
  { Icon: Brain, x: '10%', y: '15%', size: 40, delay: 0 },
  { Icon: Heart, x: '85%', y: '20%', size: 30, delay: 0.5 },
  { Icon: Shield, x: '15%', y: '75%', size: 35, delay: 1 },
  { Icon: Sparkles, x: '80%', y: '70%', size: 28, delay: 1.5 },
  { Icon: Brain, x: '50%', y: '10%', size: 25, delay: 0.8 },
  { Icon: Heart, x: '90%', y: '50%', size: 22, delay: 1.2 },
];

export default function Splash() {
  const [selectedMood, setSelectedMood] = useState(null);
  const navigate = useNavigate();

  // 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleGetStarted = () => {
    navigate('/home', { state: { mood: selectedMood || 3 } });
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 overflow-hidden relative"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
            top: '-10%',
            right: '-10%',
          }}
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
            bottom: '-5%',
            left: '-10%',
          }}
          animate={{ scale: [1, 1.3, 1], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
            top: '40%',
            left: '50%',
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating icons */}
      {floatingIcons.map(({ Icon, x, y, size, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-purple-500/10 pointer-events-none"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay,
            ease: 'easeInOut',
          }}
        >
          <Icon style={{ width: size, height: size }} />
        </motion.div>
      ))}

      {/* Main content with 3D perspective */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8 max-w-lg w-full"
        style={{
          perspective: 1000,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Logo + Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
          className="text-center"
        >
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500/30 to-pink-500/20 flex items-center justify-center mx-auto glow">
              <Sparkles className="w-10 h-10 text-purple-400" />
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl font-bold gradient-text mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.4 }}
          >
            MindSpace AI
          </motion.h1>

          <motion.p
            className="text-gray-400 text-lg md:text-xl max-w-sm mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Your mental clarity companion.
            <br />
            <span className="text-purple-300">Think clearer. Feel lighter.</span>
          </motion.p>
        </motion.div>

        {/* Mood Selection */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="w-full"
        >
          <motion.p
            className="text-center text-sm text-gray-400 mb-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            How are you feeling right now?
          </motion.p>

          <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
            {moods.map((mood, i) => (
              <motion.button
                key={mood.value}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.1, type: 'spring', stiffness: 120 }}
                whileHover={{
                  scale: 1.12,
                  y: -8,
                  rotateZ: [-2, 2, 0],
                  transition: { duration: 0.3 },
                }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setSelectedMood(mood.value)}
                className={`
                  w-16 h-16 md:w-20 md:h-20 rounded-2xl flex flex-col items-center justify-center
                  cursor-pointer border-2 transition-all duration-300
                  ${
                    selectedMood === mood.value
                      ? 'border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/20'
                      : 'border-white/10 bg-white/5 hover:border-purple-400/50 hover:bg-white/10'
                  }
                `}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.span
                  className="text-3xl md:text-4xl"
                  animate={
                    selectedMood === mood.value
                      ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                      : {}
                  }
                  transition={{ duration: 0.6 }}
                >
                  {mood.emoji}
                </motion.span>
                <span
                  className={`text-xs mt-1 ${
                    selectedMood === mood.value ? 'text-purple-300' : 'text-gray-500'
                  }`}
                >
                  {mood.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Features pills */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex gap-3 flex-wrap justify-center"
        >
          {['AI Analysis', 'Thought Reframing', 'Mood Tracking'].map((label, i) => (
            <motion.span
              key={label}
              className="px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 text-gray-400"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>

        {/* Get Started Button */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.6, type: 'spring', stiffness: 80 }}
          className="w-full flex justify-center mt-4"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.15)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGetStarted}
            className="
              flex items-center gap-3 px-10 py-4 rounded-2xl
              bg-gradient-to-r from-purple-600 to-purple-500
              hover:from-purple-500 hover:to-purple-400
              text-white font-semibold text-base
              cursor-pointer border-0
              shadow-lg shadow-purple-500/25
              transition-all duration-300
            "
          >
            Get Started
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Bottom subtle text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-xs text-gray-600 text-center"
        >
          Powered by AI — Your thoughts stay private
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
