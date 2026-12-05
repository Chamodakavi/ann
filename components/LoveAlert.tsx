'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

interface LoveAlertProps {
  isOpen: boolean;
  onClose: () => void;
  onConfetti?: () => void;
}

export default function LoveAlert({ isOpen, onClose, onConfetti }: LoveAlertProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md touch-none"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Love message"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-100 relative overflow-hidden max-h-[90vh] overflow-y-auto touch-none"
          >
            <div className="p-8 text-center">
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-rose-400 to-amber-400 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(225,29,72,0.3)]"
              >
                <Heart className="w-10 h-10 fill-white text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="space-y-3"
              >
                <h3 className="text-2xl font-serif italic text-stone-900">
                  "I Love You"
                </h3>
                <p className="text-lg text-stone-700 font-sans leading-relaxed">
                  To the moon and back, forever and always. ✨
                </p>
                <p className="text-stone-600 font-sans">
                  Here's to infinite chapters together.
                </p>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="mt-8 w-full py-3.5 px-6 rounded-2xl font-medium shadow-lg bg-gradient-to-r from-rose-600 to-rose-700 text-white transition-all touch-manipulation"
              >
                <span className="flex items-center justify-center space-x-2">
                  <Heart className="w-5 h-5 text-amber-200" />
                  <span>That's My Heart</span>
                </span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}