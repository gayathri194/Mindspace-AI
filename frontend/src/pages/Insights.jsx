import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Clock, TrendingUp, Download, Filter } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { getHistory } from '../lib/api';
import { useAuth } from '../lib/AuthContext';
import { useTheme } from '../lib/ThemeContext';

const moodEmojis = { 1: '😢', 2: '😟', 3: '😐', 4: '🙂', 5: '😊' };

const categories = ['all', 'academic', 'social', 'self-worth', 'future', 'relationships', 'health', 'general'];

const dummyMoodData = [
  { date: 'Mon', mood: 3 },
  { date: 'Tue', mood: 2 },
  { date: 'Wed', mood: 4 },
  { date: 'Thu', mood: 3 },
  { date: 'Fri', mood: 5 },
  { date: 'Sat', mood: 4 },
  { date: 'Sun', mood: 4 },
];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    return (
      <div className="glass p-3 text-sm">
        <p className="text-white">
          Mood: {moodEmojis[value] || '😐'} {value}/5
        </p>
      </div>
    );
  }
  return null;
}

function exportCSV(history) {
  const headers = ['Date', 'Thought', 'Emotion', 'Mood', 'Analysis', 'Reframe'];
  const rows = history.map((item) => [
    new Date(item.created_at).toLocaleDateString(),
    `"${(item.thought_text || '').replace(/"/g, '""')}"`,
    item.emotion || '',
    item.mood || '',
    `"${(item.analysis || '').replace(/"/g, '""')}"`,
    `"${(item.reframe || '').replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mindspace-history-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Insights() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const { user } = useAuth();
  const { theme } = useTheme();

  useEffect(() => {
    getHistory(user?.id)
      .then((res) => setHistory(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const filteredHistory =
    activeCategory === 'all'
      ? history
      : history.filter((item) => {
          const parsed = typeof item.actions === 'string' ? JSON.parse(item.actions) : item.actions;
          const meta = parsed?.meta || item.meta;
          return meta?.category === activeCategory || item.emotion?.toLowerCase().includes(activeCategory);
        });

  const moodData =
    history.length > 0
      ? history
          .slice(0, 7)
          .reverse()
          .map((item) => ({
            date: new Date(item.created_at).toLocaleDateString('en-US', { weekday: 'short' }),
            mood: item.mood || 3,
          }))
      : dummyMoodData;

  return (
    <div className={`min-h-screen pt-20 pb-12 px-4 ${theme === 'light' ? 'text-gray-800' : ''}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-8"
        >
          <h1 className="text-3xl font-bold gradient-text mb-2">Your Insights</h1>
          <p className={theme === 'light' ? 'text-gray-500' : 'text-gray-400'}>
            Track your emotional journey over time
          </p>
        </motion.div>

        {/* Mood Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass glow p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-semibold text-white">Mood Trend</h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={moodData}>
              <defs>
                <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
              <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} stroke="#6b7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="mood"
                stroke="#8b5cf6"
                strokeWidth={2}
                fill="url(#moodGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Filters + Export */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold text-white">Thought History</h2>
            </div>
            {history.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportCSV(history)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 text-sm cursor-pointer border-0 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </motion.button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400" />
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs capitalize cursor-pointer border-0 transition-colors ${
                  activeCategory === cat
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* History List */}
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : filteredHistory.length === 0 ? (
            <div className="glass p-12 text-center">
              <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className={theme === 'light' ? 'text-gray-500' : 'text-gray-400'}>
                {history.length === 0
                  ? 'No thoughts recorded yet.'
                  : 'No thoughts in this category.'}
              </p>
              {history.length === 0 && (
                <p className="text-gray-500 text-sm mt-1">
                  Head to the home page and share what's on your mind.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHistory.map((item, i) => (
                <motion.div
                  key={item.id || i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass p-4 glass-hover cursor-default"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm mb-2 ${theme === 'light' ? 'text-gray-700' : 'text-white'}`}>
                        {item.thought_text}
                      </p>
                      {item.reframe && (
                        <p className="text-xs text-purple-300 mb-2 italic">
                          Reframe: {item.reframe}
                        </p>
                      )}
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full text-xs bg-pink-500/20 text-pink-300 capitalize">
                          {item.emotion}
                        </span>
                        <span className="text-xs text-gray-500">
                          {moodEmojis[item.mood] || '😐'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
