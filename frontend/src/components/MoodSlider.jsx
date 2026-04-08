import { motion } from 'framer-motion';

const moods = [
  { emoji: '😢', label: 'Awful', value: 1 },
  { emoji: '😟', label: 'Bad', value: 2 },
  { emoji: '😐', label: 'Okay', value: 3 },
  { emoji: '🙂', label: 'Good', value: 4 },
  { emoji: '😊', label: 'Great', value: 5 },
];

export default function MoodSlider({ value, onChange }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-400">How are you feeling?</p>
      <div className="flex gap-3">
        {moods.map((mood) => (
          <motion.button
            key={mood.value}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(mood.value)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl cursor-pointer border-0 transition-all ${
              value === mood.value
                ? 'bg-purple-500/20 shadow-lg shadow-purple-500/10'
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs text-gray-400">{mood.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
