import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BellOff, X, Clock } from 'lucide-react';

const REMINDER_KEY = 'mindspace-reminder';

export default function ReminderSetup() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [time, setTime] = useState('20:00');
  const [permission, setPermission] = useState('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
    const saved = localStorage.getItem(REMINDER_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setEnabled(data.enabled);
      setTime(data.time);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const checkReminder = () => {
      const now = new Date();
      const [hours, minutes] = time.split(':').map(Number);
      if (now.getHours() === hours && now.getMinutes() === minutes) {
        showNotification();
      }
    };

    const interval = setInterval(checkReminder, 60000);
    return () => clearInterval(interval);
  }, [enabled, time]);

  const showNotification = () => {
    if (Notification.permission === 'granted') {
      new Notification('MindSpace AI', {
        body: "How are you feeling? Take a moment to check in with your thoughts. 🧠",
        icon: '/favicon.svg',
      });
    }
  };

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result === 'granted';
    }
    return false;
  };

  const toggleReminder = async () => {
    if (!enabled) {
      const granted = permission === 'granted' || (await requestPermission());
      if (!granted) return;
    }

    const newEnabled = !enabled;
    setEnabled(newEnabled);
    localStorage.setItem(REMINDER_KEY, JSON.stringify({ enabled: newEnabled, time }));
  };

  const updateTime = (newTime) => {
    setTime(newTime);
    localStorage.setItem(REMINDER_KEY, JSON.stringify({ enabled, time: newTime }));
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className={`p-2.5 rounded-xl border-0 cursor-pointer transition-all ${
          enabled
            ? 'bg-purple-500/20 text-purple-400'
            : 'bg-white/5 text-gray-400 hover:text-purple-400 hover:bg-white/10'
        }`}
        title="Daily reminder"
      >
        {enabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.6)' }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass glow p-6 w-full max-w-sm space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Daily Reminder</h3>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-lg bg-white/5 hover:bg-white/10 border-0 cursor-pointer text-gray-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-gray-400">
                Get a gentle reminder to check in with your thoughts each day.
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Enable reminder</span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleReminder}
                  className={`w-12 h-7 rounded-full border-0 cursor-pointer transition-colors relative ${
                    enabled ? 'bg-purple-600' : 'bg-white/10'
                  }`}
                >
                  <motion.div
                    className="w-5 h-5 rounded-full bg-white absolute top-1"
                    animate={{ left: enabled ? 24 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {enabled && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">Reminder time</span>
                  </div>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => updateTime(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none"
                  />
                </motion.div>
              )}

              {permission === 'denied' && (
                <p className="text-xs text-red-400">
                  Notifications are blocked. Please enable them in your browser settings.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
