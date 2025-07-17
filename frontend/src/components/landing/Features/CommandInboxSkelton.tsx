import { motion } from "framer-motion";
import { SparklesIcon } from "lucide-react";
import { useState } from "react";

const CommandInboxSkeleton = () => {
  const [isListening, setIsListening] = useState(false);
  const [currentCommand, setCurrentCommand] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);

  const commands = [
    { text: 'Archive all promotional emails', icon: '🗂️', delay: 0.5 },
    { text: 'Mark unread as important', icon: '⭐', delay: 1 },
    { text: 'Schedule reply for tomorrow', icon: '⏰', delay: 1.5 },
    { text: 'Move spam to trash', icon: '🗑️', delay: 2 },
  ];

  const handleVoiceCommand = () => {
    setIsListening(true);
    setCurrentCommand('');

    // Simulate voice recognition
    setTimeout(() => {
      setCurrentCommand('Archive all promotional emails');
      setIsListening(false);
      setIsExecuting(true);

      setTimeout(() => {
        setIsExecuting(false);
        setCurrentCommand('');
      }, 2000);
    }, 2000);
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4"
    >
      {/* Voice Command Interface */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          Command Your Inbox
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleVoiceCommand}
          className={`p-2 rounded-full transition-all duration-300 ${
            isListening
              ? 'bg-red-500 text-white animate-pulse'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
          }`}
        >
          🎤
        </motion.button>
      </div>

      {/* Voice Recognition Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: isListening || currentCommand ? 1 : 0,
          scale: isListening || currentCommand ? 1 : 0.9,
        }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3"
      >
        {isListening && (
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    scaleY: [1, 2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                  className="w-1 h-4 bg-purple-500 rounded-full"
                />
              ))}
            </div>
            <span className="text-xs text-purple-600 dark:text-purple-400">
              Listening...
            </span>
          </div>
        )}

        {currentCommand && !isListening && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-600 dark:text-neutral-400">
              "{currentCommand}"
            </span>
            {isExecuting && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full"
              />
            )}
          </div>
        )}
      </motion.div>

      {/* Quick Commands */}
      <div className="space-y-2">
        <span className="text-xs text-neutral-500 flex items-center">
          <SparklesIcon className="h-3 w-3 mr-1" />
          Quick Commands
        </span>

        {commands.map((command, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="flex items-center space-x-3 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] cursor-pointer group"
          >
            <span className="text-lg">{command.icon}</span>
            <span className="text-xs text-neutral-600 dark:text-neutral-400 flex-1">
              {command.text}
            </span>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ opacity: 1, scale: 1 }}
              className="text-xs bg-purple-100 dark:bg-purple-900/40 text-purple-600 px-2 py-1 rounded-full"
            >
              Try it
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Status indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-center space-x-2 pt-2"
      >
        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs text-green-600 dark:text-green-400">
          Voice commands ready
        </span>
      </motion.div>
    </motion.div>
  );
};

export default CommandInboxSkeleton;
