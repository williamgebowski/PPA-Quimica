import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 3000;
    const interval = 30;
    const increment = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  const bubbles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 8,
    delay: Math.random() * 2,
    duration: Math.random() * 2 + 2,
    color: ['#00D4FF', '#39FF14', '#BF00FF', '#FF1493'][Math.floor(Math.random() * 4)],
  }));

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #060912 0%, #0a0f1a 50%, #0d0820 100%)',
          }}
        >
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10">
            <div 
              className="w-full h-full"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
              }}
            />
          </div>

          {/* Floating Particles */}
          {bubbles.map((bubble) => (
            <motion.div
              key={bubble.id}
              className="absolute rounded-full"
              style={{
                width: bubble.size,
                height: bubble.size,
                background: `radial-gradient(circle at 30% 30%, ${bubble.color}, transparent)`,
                boxShadow: `0 0 ${bubble.size * 2}px ${bubble.color}40`,
                left: `${Math.random() * 100}%`,
                bottom: '-50px',
              }}
              animate={{
                y: [0, -window.innerHeight - 100],
                x: [0, (Math.random() - 0.5) * 100],
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1, 1, 0.3],
              }}
              transition={{
                duration: bubble.duration + 2,
                delay: bubble.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Laboratory Glassware Animation */}
          <div className="relative flex items-center justify-center gap-8 mb-32">
            {/* Flask 1 - Blue Liquid */}
            <motion.div
              className="relative"
              animate={{ 
                rotate: [-5, 5, -5],
                y: [0, -5, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="60" height="80" viewBox="0 0 60 80" className="opacity-80">
                <defs>
                  <linearGradient id="flask1Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 0 L20 30 L5 75 Q5 80 10 80 L50 80 Q55 80 55 75 L40 30 L40 0 Z"
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="2"
                />
                <motion.path
                  d="M8 72 L12 50 L20 35 L30 45 L40 35 L48 50 L52 72 Q52 76 48 76 L12 76 Q8 76 8 72"
                  fill="url(#flask1Grad)"
                  animate={{ 
                    d: [
                      "M8 72 L12 50 L20 35 L30 45 L40 35 L48 50 L52 72 Q52 76 48 76 L12 76 Q8 76 8 72",
                      "M8 72 L14 48 L22 38 L30 42 L38 38 L46 48 L52 72 Q52 76 48 76 L12 76 Q8 76 8 72",
                      "M8 72 L12 50 L20 35 L30 45 L40 35 L48 50 L52 72 Q52 76 48 76 L12 76 Q8 76 8 72",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Bubbles in flask */}
                {[...Array(4)].map((_, i) => (
                  <motion.circle
                    key={i}
                    r={3 + i}
                    cx={20 + i * 8}
                    fill="#00D4FF"
                    opacity={0.6}
                    animate={{
                      cy: [70, 40, 70],
                      opacity: [0.6, 0.3, 0.6],
                    }}
                    transition={{
                      duration: 1.5 + i * 0.3,
                      delay: i * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Test Tube - Green Liquid */}
            <motion.div
              className="relative"
              animate={{ 
                rotate: [3, -3, 3],
                y: [0, -8, 0],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <svg width="35" height="90" viewBox="0 0 35 90" className="opacity-80">
                <defs>
                  <linearGradient id="tubeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#39FF14" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <rect x="5" y="0" width="25" height="85" rx="12" fill="none" stroke="#39FF14" strokeWidth="2" />
                <motion.rect
                  x="7"
                  y={45}
                  width="21"
                  height="36"
                  rx="10"
                  fill="url(#tubeGrad)"
                  animate={{ y: [45, 40, 45] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Rising bubbles */}
                {[...Array(5)].map((_, i) => (
                  <motion.circle
                    key={i}
                    r={2 + Math.random() * 2}
                    cx={12 + (i % 2) * 10}
                    fill="#39FF14"
                    opacity={0.7}
                    animate={{
                      cy: [78, 50, 78],
                      opacity: [0.7, 0.2, 0.7],
                    }}
                    transition={{
                      duration: 1 + Math.random(),
                      delay: i * 0.3,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Beaker - Purple Liquid */}
            <motion.div
              className="relative"
              animate={{ 
                rotate: [-4, 4, -4],
                y: [0, -6, 0],
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <svg width="55" height="65" viewBox="0 0 55 65" className="opacity-80">
                <defs>
                  <linearGradient id="beakerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#BF00FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#BF00FF" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 15 L5 55 Q5 62 12 62 L43 62 Q50 62 50 55 L50 15"
                  fill="none"
                  stroke="#BF00FF"
                  strokeWidth="2"
                />
                <line x1="0" y1="15" x2="55" y2="15" stroke="#BF00FF" strokeWidth="2" />
                <motion.path
                  d="M7 52 L7 45 L48 45 L48 52 Q48 58 43 58 L12 58 Q7 58 7 52"
                  fill="url(#beakerGrad)"
                  animate={{
                    d: [
                      "M7 52 L7 45 L48 45 L48 52 Q48 58 43 58 L12 58 Q7 58 7 52",
                      "M7 52 L7 42 L48 42 L48 52 Q48 58 43 58 L12 58 Q7 58 7 52",
                      "M7 52 L7 45 L48 45 L48 52 Q48 58 43 58 L12 58 Q7 58 7 52",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Measurement lines */}
                <line x1="40" y1="25" x2="48" y2="25" stroke="#BF00FF" strokeWidth="1" opacity="0.5" />
                <line x1="40" y1="35" x2="48" y2="35" stroke="#BF00FF" strokeWidth="1" opacity="0.5" />
              </svg>
            </motion.div>

            {/* Paint Splash Effects */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg width="120" height="40" viewBox="0 0 120 40">
                <ellipse cx="60" cy="35" rx="50" ry="5" fill="#00D4FF" opacity="0.3" />
                <ellipse cx="30" cy="30" rx="15" ry="3" fill="#39FF14" opacity="0.3" />
                <ellipse cx="90" cy="32" rx="20" ry="4" fill="#BF00FF" opacity="0.3" />
              </svg>
            </motion.div>
          </div>

          {/* Central Content */}
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <h1 className="font-orbitron text-4xl md:text-5xl font-bold tracking-wider">
                <span className="text-white">PPA</span>
                <span className="text-neon-blue"> Química</span>
              </h1>
              <p className="text-white/50 text-sm mt-2 font-rajdhani tracking-widest uppercase">
                Inovação em Tintas e Resinas
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-72 md:w-96 mx-auto">
              <div className="flex justify-between text-sm mb-2 font-rajdhani">
                <span className="text-neon-blue">Inicializando sistema</span>
                <span className="text-white font-mono">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #00D4FF 0%, #39FF14 50%, #BF00FF 100%)',
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: 'linear' }}
                />
              </div>
              
              {/* Loading Status */}
              <motion.div 
                className="mt-3 text-xs text-white/40 font-mono"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {progress < 30 && 'Carregando módulos químicos...'}
                {progress >= 30 && progress < 60 && 'Sincronizando formulações...'}
                {progress >= 60 && progress < 90 && 'Otimizando reações...'}
                {progress >= 90 && 'Pronto para iniciar...'}
              </motion.div>
            </div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-neon-blue/30" />
          <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-neon-blue/30" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-neon-blue/30" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-neon-blue/30" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
