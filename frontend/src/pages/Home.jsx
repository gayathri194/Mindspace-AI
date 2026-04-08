import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import LoadingAnimation from '../components/LoadingAnimation';
import ResultCards from '../components/ResultCards';
import VoiceInput from '../components/VoiceInput';
import ShareResult from '../components/ShareResult';
import ReminderSetup from '../components/ReminderSetup';
import { analyzeThought, saveThought } from '../lib/api';
import { useAuth } from '../lib/AuthContext';
import { useTheme } from '../lib/ThemeContext';

export default function Home() {
  const location = useLocation();
  const [thought, setThought] = useState('');
  const [mood] = useState(location.state?.mood || 3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [originalThought, setOriginalThought] = useState('');
  const [error, setError] = useState('');
  const { user } = useAuth();
  const { theme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!thought.trim() || loading) return;

    setLoading(true);
    setError('');
    setResult(null);
    setOriginalThought(thought.trim());

    try {
      const response = await analyzeThought(thought.trim());

      if (response.success) {
        setResult(response.data);

        saveThought({
          user_id: user?.id || null,
          thought_text: thought.trim(),
          emotion: response.data.emotion,
          analysis: response.data.analysis,
          overthinking: response.data.overthinking,
          reframe: response.data.reframe,
          actions: response.data.actions,
          mood,
        }).catch(() => {});
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setThought('');
    setOriginalThought('');
    setError('');
  };

  const handleVoiceTranscript = (transcript) => {
    setThought((prev) => (prev ? prev + ' ' + transcript : transcript));
  };

  return (
    <motion.div
      className={`min-h-screen pt-20 pb-12 px-4 ${theme === 'light' ? 'text-gray-800' : ''}`}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-3xl mx-auto">
        {!result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-8 pt-8"
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" />
                <ReminderSetup />
              </div>
              <h2 className={`text-2xl md:text-3xl font-bold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
                What's on your mind?
              </h2>
              <p className={`text-sm max-w-md mx-auto ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                Share your thoughts and let AI help you find clarity
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl">
              <div className="glass glow p-2">
                <textarea
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  placeholder="Type or speak your thoughts here..."
                  rows={5}
                  maxLength={2000}
                  className={`w-full bg-transparent border-0 outline-none resize-none placeholder-gray-500 p-4 text-base ${
                    theme === 'light' ? 'text-gray-800' : 'text-white'
                  }`}
                />
                <div className="flex items-center justify-between px-4 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{thought.length}/2000</span>
                    <VoiceInput onTranscript={handleVoiceTranscript} />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!thought.trim()}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm cursor-pointer border-0 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Analyze
                  </motion.button>
                </div>
              </div>
            </form>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-sm"
              >
                {error}
              </motion.p>
            )}
          </motion.div>
        )}

        {loading && <LoadingAnimation />}

        {result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8 pt-4 relative"
          >
            {/* Background accent blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <motion.div
                className="absolute w-80 h-80 rounded-full opacity-10"
                style={{
                  background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
                  top: '-5%',
                  right: '-15%',
                }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 6, repeat: Infinity }}
              />
              <motion.div
                className="absolute w-64 h-64 rounded-full opacity-10"
                style={{
                  background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
                  bottom: '10%',
                  left: '-10%',
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-3 relative z-10">
              <motion.div
                className="flex items-center gap-3"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </motion.div>
                <h2 className={`text-2xl md:text-3xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
                  Your Analysis
                </h2>
              </motion.div>
              <motion.div
                className="flex items-center gap-3"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <ShareResult data={result} originalThought={originalThought} />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 text-sm cursor-pointer border-0 transition-colors"
                >
                  New Thought
                </motion.button>
              </motion.div>
            </div>

            <ResultCards data={result} originalThought={originalThought} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
