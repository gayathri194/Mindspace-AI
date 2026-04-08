import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Mail, Lock, Sparkles, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { useTheme } from '../lib/ThemeContext';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const { user, signOut } = useAuth();
  const { theme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!supabase) {
        setMessage({
          type: 'info',
          text: 'Supabase is not configured. Add your credentials to .env to enable authentication.',
        });
        return;
      }

      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Logged in successfully!' });
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Check your email to confirm your account!' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="glass glow p-8 text-center space-y-6">
            <Sparkles className="w-10 h-10 text-purple-400 mx-auto" />
            <h1 className="text-2xl font-bold gradient-text">Welcome!</h1>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
              Signed in as <span className="text-purple-300">{user.email}</span>
            </p>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
              Your thoughts are now linked to your account and will be saved to your personal history.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={signOut}
              className="flex items-center justify-center gap-2 mx-auto px-6 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 text-sm cursor-pointer border-0 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Sparkles className="w-10 h-10 text-purple-400 mx-auto mb-3" />
          <h1 className="text-3xl font-bold gradient-text mb-2">
            {isLogin ? 'Welcome Back' : 'Join MindSpace'}
          </h1>
          <p className={`text-sm ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
            {isLogin
              ? 'Sign in to access your thought history'
              : 'Create an account to save your journey'}
          </p>
        </div>

        <div className="glass glow p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={`text-sm mb-1.5 block ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                Email
              </label>
              <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                <Mail className="w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={`flex-1 bg-transparent border-0 outline-none placeholder-gray-500 text-sm ${
                    theme === 'light' ? 'text-gray-800' : 'text-white'
                  }`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={`text-sm mb-1.5 block ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                Password
              </label>
              <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                <Lock className="w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`flex-1 bg-transparent border-0 outline-none placeholder-gray-500 text-sm ${
                    theme === 'light' ? 'text-gray-800' : 'text-white'
                  }`}
                  required
                  minLength={6}
                />
              </div>
            </div>

            {message.text && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`p-3 rounded-lg text-sm ${
                  message.type === 'error'
                    ? 'bg-red-500/10 text-red-400'
                    : message.type === 'success'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-blue-500/10 text-blue-400'
                }`}
              >
                {message.text}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-medium text-sm cursor-pointer border-0 transition-colors"
            >
              {isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage({ type: '', text: '' });
              }}
              className="text-sm text-purple-400 hover:text-purple-300 cursor-pointer bg-transparent border-0 transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
