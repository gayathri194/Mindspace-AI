import { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Heart, Brain, AlertTriangle, RefreshCw, Zap, Target, ArrowDown, CheckCircle } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9, rotateX: 15 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { delay: i * 0.18, duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] },
  }),
};

function Card3D({ icon: Icon, title, children, color, gradientFrom, gradientTo, index, span }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), { stiffness: 150, damping: 20 });

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ perspective: 600, rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden ${span ? 'md:col-span-2' : ''}`}
    >
      <div className="glass glow p-6 md:p-7 flex flex-col gap-4 h-full relative">
        {/* Animated corner gradient blob */}
        <motion.div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${gradientFrom} 0%, transparent 70%)` }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Header */}
        <div className="flex items-center gap-4 relative z-10">
          <motion.div
            className={`p-3 rounded-2xl ${color}`}
            whileHover={{ scale: 1.15, rotate: 10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Icon className="w-7 h-7" />
          </motion.div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>

        {/* Content */}
        <div className="text-gray-300 text-sm md:text-base leading-relaxed relative z-10">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function SeverityMeter({ severity }) {
  const levels = { low: 1, medium: 2, high: 3 };
  const level = levels[severity] || 1;
  const colors = ['bg-green-500', 'bg-yellow-500', 'bg-red-500'];

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-400">Severity:</span>
      <div className="flex gap-1">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`w-6 h-2 rounded-full ${i <= level ? colors[level - 1] : 'bg-white/10'}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          />
        ))}
      </div>
      <span className="text-xs text-gray-400 capitalize">{severity}</span>
    </div>
  );
}

export default function ResultCards({ data, originalThought }) {
  const [completedSteps, setCompletedSteps] = useState([]);

  const toggleStep = (i) => {
    setCompletedSteps((prev) =>
      prev.includes(i) ? prev.filter((s) => s !== i) : [...prev, i]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
      style={{ perspective: 1000 }}
    >
      {/* Emotion — Full width hero card */}
      <Card3D
        icon={Heart}
        title="Emotion Detected"
        color="bg-pink-500/20 text-pink-400"
        gradientFrom="#ec4899"
        gradientTo="#f43f5e"
        index={0}
        span
      >
        <div className="flex items-center gap-4">
          <motion.span
            className="text-4xl md:text-5xl"
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {data.emotion === 'anxiety' ? '😰' :
             data.emotion === 'sadness' ? '😢' :
             data.emotion === 'frustration' ? '😤' :
             data.emotion === 'confusion' ? '😵‍💫' :
             data.emotion === 'overwhelm' ? '🤯' :
             data.emotion === 'fear' ? '😨' :
             data.emotion === 'anger' ? '😠' :
             data.emotion === 'hope' ? '🌟' : '💭'}
          </motion.span>
          <div>
            <motion.p
              className="text-2xl md:text-3xl capitalize font-bold text-pink-300"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {data.emotion}
            </motion.p>
            <p className="text-gray-400 text-sm mt-1">Primary emotion detected in your thought</p>
          </div>
        </div>
      </Card3D>

      {/* Analysis */}
      <Card3D
        icon={Brain}
        title="Thought Analysis"
        color="bg-blue-500/20 text-blue-400"
        gradientFrom="#3b82f6"
        gradientTo="#6366f1"
        index={1}
      >
        <p className="leading-relaxed">{data.analysis}</p>
      </Card3D>

      {/* Overthinking */}
      <Card3D
        icon={AlertTriangle}
        title="Overthinking Check"
        color={
          data.overthinking?.is_overthinking
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-green-500/20 text-green-400'
        }
        gradientFrom={data.overthinking?.is_overthinking ? '#f59e0b' : '#22c55e'}
        gradientTo={data.overthinking?.is_overthinking ? '#ef4444' : '#10b981'}
        index={2}
      >
        <motion.div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold mb-3 ${
            data.overthinking?.is_overthinking
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/20'
              : 'bg-green-500/15 text-green-300 border border-green-500/20'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          {data.overthinking?.is_overthinking ? (
            <AlertTriangle className="w-4 h-4" />
          ) : (
            <CheckCircle className="w-4 h-4" />
          )}
          {data.overthinking?.is_overthinking ? 'Yes, likely overthinking' : 'Not overthinking'}
        </motion.div>
        <p>{data.overthinking?.explanation}</p>
      </Card3D>

      {/* Reframe — Full width */}
      <Card3D
        icon={RefreshCw}
        title="Reframed Thought"
        color="bg-purple-500/20 text-purple-400"
        gradientFrom="#8b5cf6"
        gradientTo="#a855f7"
        index={3}
        span
      >
        <div className="flex flex-col md:flex-row items-stretch gap-4">
          <motion.div
            className="flex-1 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-xs text-red-400 mb-2 font-bold uppercase tracking-wider">Before</p>
            <p className="text-gray-300 italic text-base">"{originalThought}"</p>
          </motion.div>

          <motion.div
            className="flex items-center justify-center"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center md:rotate-[-90deg]">
              <ArrowDown className="w-5 h-5 text-purple-400" />
            </div>
          </motion.div>

          <motion.div
            className="flex-1 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-xs text-green-400 mb-2 font-bold uppercase tracking-wider">After</p>
            <p className="text-gray-200 text-base">{data.reframe}</p>
          </motion.div>
        </div>
      </Card3D>

      {/* Action Steps — Interactive checkboxes */}
      <Card3D
        icon={Target}
        title="Action Steps"
        color="bg-cyan-500/20 text-cyan-400"
        gradientFrom="#06b6d4"
        gradientTo="#0891b2"
        index={4}
      >
        <ol className="space-y-3 list-none p-0 m-0">
          {data.actions?.steps?.map((step, i) => (
            <motion.li
              key={i}
              className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                completedSteps.includes(i)
                  ? 'bg-green-500/10 border border-green-500/20'
                  : 'bg-white/5 border border-transparent hover:bg-white/10'
              }`}
              onClick={() => toggleStep(i)}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              whileHover={{ x: 4 }}
            >
              <motion.div
                className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  completedSteps.includes(i)
                    ? 'bg-green-500/30 text-green-300'
                    : 'bg-cyan-500/20 text-cyan-400'
                }`}
                animate={completedSteps.includes(i) ? { scale: [1, 1.3, 1] } : {}}
              >
                {completedSteps.includes(i) ? '✓' : i + 1}
              </motion.div>
              <span className={completedSteps.includes(i) ? 'line-through text-gray-500' : ''}>
                {step}
              </span>
            </motion.li>
          ))}
        </ol>
        <motion.p
          className="text-xs text-gray-500 mt-3"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Tap to mark steps as done
        </motion.p>
      </Card3D>

      {/* Micro Step */}
      <Card3D
        icon={Zap}
        title="Do This Right Now"
        color="bg-yellow-500/20 text-yellow-400"
        gradientFrom="#eab308"
        gradientTo="#f59e0b"
        index={5}
      >
        <motion.div
          className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"
          animate={{
            boxShadow: [
              '0 0 0px rgba(234, 179, 8, 0)',
              '0 0 20px rgba(234, 179, 8, 0.15)',
              '0 0 0px rgba(234, 179, 8, 0)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="flex items-center gap-2 mb-2"
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-xs text-yellow-400 font-bold uppercase tracking-wider">Under 2 minutes</span>
          </motion.div>
          <p className="text-yellow-100 font-semibold text-base md:text-lg">{data.actions?.micro_step}</p>
        </motion.div>

        {data.meta && (
          <div className="flex flex-col gap-3 mt-4">
            <SeverityMeter severity={data.meta.severity} />
            <div className="flex gap-2 flex-wrap">
              <motion.span
                className="px-3 py-1.5 rounded-xl text-xs bg-white/5 border border-white/10 text-gray-400"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 }}
              >
                Category: {data.meta.category}
              </motion.span>
              {data.meta.confidence && (
                <motion.span
                  className="px-3 py-1.5 rounded-xl text-xs bg-white/5 border border-white/10 text-gray-400"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  Confidence: {Math.round(data.meta.confidence * 100)}%
                </motion.span>
              )}
            </div>
          </div>
        )}
      </Card3D>
    </motion.div>
  );
}
