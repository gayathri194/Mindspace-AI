import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, BarChart3, User, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';

const navItems = [
  { path: '/home', label: 'Home', icon: Brain },
  { path: '/insights', label: 'Insights', icon: BarChart3 },
  { path: '/auth', label: 'Account', icon: User },
];

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-0 border-b border-glass-border">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-2 no-underline">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <span className="text-lg font-semibold gradient-text">MindSpace AI</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className="relative px-4 py-2 rounded-lg flex items-center gap-2 text-sm no-underline transition-colors"
                style={{ color: isActive ? '#c4b5fd' : '#9ca3af' }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'rgba(139, 92, 246, 0.15)' }}
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10 hidden sm:inline">{label}</span>
              </Link>
            );
          })}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 border-0 cursor-pointer text-gray-400 hover:text-purple-400 transition-colors"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
