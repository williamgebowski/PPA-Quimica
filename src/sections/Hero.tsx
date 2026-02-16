import { motion } from 'framer-motion';
import { ArrowRight, Beaker, Sparkles, Zap } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0">
        {/* Gradient Background */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(0, 212, 255, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 20%, rgba(191, 0, 255, 0.1) 0%, transparent 40%),
              radial-gradient(ellipse at 40% 80%, rgba(57, 255, 20, 0.08) 0%, transparent 40%),
              linear-gradient(135deg, #060912 0%, #0a0f1a 50%, #0d0820 100%)
            `,
          }}
        />

        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating Chemical Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Molecule 1 */}
          <motion.div
            className="absolute top-[15%] left-[10%]"
            animate={{ 
              y: [0, -30, 0], 
              rotate: [0, 10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="80" height="80" viewBox="0 0 80 80" className="opacity-30">
              <circle cx="40" cy="20" r="12" fill="#00D4FF" />
              <circle cx="20" cy="50" r="10" fill="#39FF14" />
              <circle cx="60" cy="50" r="10" fill="#BF00FF" />
              <line x1="40" y1="32" x2="25" y2="42" stroke="#00D4FF" strokeWidth="2" />
              <line x1="40" y1="32" x2="55" y2="42" stroke="#00D4FF" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Molecule 2 */}
          <motion.div
            className="absolute top-[25%] right-[15%]"
            animate={{ 
              y: [0, 20, 0], 
              rotate: [0, -15, 0],
              scale: [1, 0.95, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <svg width="100" height="100" viewBox="0 0 100 100" className="opacity-25">
              <circle cx="50" cy="30" r="15" fill="#FF1493" />
              <circle cx="30" cy="60" r="12" fill="#FF8C00" />
              <circle cx="70" cy="60" r="12" fill="#00FFFF" />
              <circle cx="50" cy="80" r="10" fill="#39FF14" />
              <line x1="50" y1="45" x2="35" y2="52" stroke="#FF1493" strokeWidth="2" />
              <line x1="50" y1="45" x2="65" y2="52" stroke="#FF1493" strokeWidth="2" />
              <line x1="35" y1="68" x2="45" y2="75" stroke="#FF8C00" strokeWidth="2" />
              <line x1="65" y1="68" x2="55" y2="75" stroke="#00FFFF" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Hexagon Pattern */}
          <motion.div
            className="absolute bottom-[20%] left-[5%]"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="120" height="120" viewBox="0 0 120 120" className="opacity-15">
              <polygon 
                points="60,10 110,35 110,85 60,110 10,85 10,35" 
                fill="none" 
                stroke="#00D4FF" 
                strokeWidth="1"
              />
              <polygon 
                points="60,25 95,42 95,78 60,95 25,78 25,42" 
                fill="none" 
                stroke="#BF00FF" 
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          {/* Floating Bubbles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 8 + Math.random() * 20,
                height: 8 + Math.random() * 20,
                background: ['#00D4FF', '#39FF14', '#BF00FF', '#FF1493'][i % 4],
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                opacity: 0.2,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, (Math.random() - 0.5) * 30, 0],
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-neon-blue/30 mb-6"
            >
              <Sparkles className="w-4 h-4 text-neon-blue" />
              <span className="text-sm text-white/70 font-rajdhani">Tecnologia Química Avançada</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-orbitron text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-white">Inovação</span>
              <br />
              <span className="text-gradient">Química</span>
              <br />
              <span className="text-white/90">Industrial</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg sm:text-xl text-white/60 mb-8 max-w-xl mx-auto lg:mx-0 font-rajdhani"
            >
              Especialistas em tintas UV, resinas industriais e soluções químicas 
              de alta performance para a indústria moderna.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10"
            >
              {[
                { value: '15+', label: 'Anos de Experiência', icon: Beaker },
                { value: '500+', label: 'Clientes Atendidos', icon: Zap },
              ].map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue/20 to-electric-purple/20 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-neon-blue" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white font-orbitron">{stat.value}</div>
                    <div className="text-xs text-white/50 font-rajdhani">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection('#contato')}
                className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-electric-purple rounded-xl text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-neon"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Solicitar Orçamento
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-electric-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button
                onClick={() => scrollToSection('#produtos')}
                className="px-8 py-4 border border-white/20 rounded-xl text-white font-semibold hover:bg-white/5 hover:border-neon-blue/50 transition-all duration-300"
              >
                Conhecer Produtos
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Central Circle */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                <svg width="400" height="400" viewBox="0 0 400 400" className="opacity-30">
                  <circle cx="200" cy="200" r="180" fill="none" stroke="#00D4FF" strokeWidth="1" strokeDasharray="10 5" />
                  <circle cx="200" cy="200" r="150" fill="none" stroke="#BF00FF" strokeWidth="1" strokeDasharray="5 10" />
                  <circle cx="200" cy="200" r="120" fill="none" stroke="#39FF14" strokeWidth="1" />
                </svg>
              </motion.div>

              {/* Central Flask */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="relative w-48 h-64">
                  <svg viewBox="0 0 150 200" className="w-full h-full">
                    <defs>
                      <linearGradient id="flaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#BF00FF" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#39FF14" stopOpacity="0.6" />
                      </linearGradient>
                      <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#BF00FF" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    
                    {/* Flask Outline */}
                    <path
                      d="M50 0 L50 60 L10 160 Q10 180 30 180 L120 180 Q140 180 140 160 L100 60 L100 0 Z"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="2"
                      opacity="0.8"
                    />
                    
                    {/* Liquid */}
                    <motion.path
                      d="M15 155 L25 120 L45 100 L75 110 L105 95 L125 120 L135 155 Q135 170 120 170 L30 170 Q15 170 15 155"
                      fill="url(#liquidGrad)"
                      animate={{
                        d: [
                          "M15 155 L25 120 L45 100 L75 110 L105 95 L125 120 L135 155 Q135 170 120 170 L30 170 Q15 170 15 155",
                          "M15 155 L28 118 L48 102 L75 108 L102 98 L122 118 L135 155 Q135 170 120 170 L30 170 Q15 170 15 155",
                          "M15 155 L25 120 L45 100 L75 110 L105 95 L125 120 L135 155 Q135 170 120 170 L30 170 Q15 170 15 155",
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    
                    {/* Bubbles */}
                    {[...Array(6)].map((_, i) => (
                      <motion.circle
                        key={i}
                        r={4 + i}
                        cx={35 + i * 15}
                        fill="#00D4FF"
                        opacity={0.6}
                        animate={{
                          cy: [165, 110, 165],
                          opacity: [0.6, 0.2, 0.6],
                        }}
                        transition={{
                          duration: 2 + i * 0.3,
                          delay: i * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                    
                    {/* Glow Effect */}
                    <ellipse cx="75" cy="185" rx="60" ry="8" fill="#00D4FF" opacity="0.2" />
                  </svg>
                </div>
              </motion.div>

              {/* Orbiting Elements */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 rounded-full"
                  style={{
                    background: ['#00D4FF', '#39FF14', '#BF00FF', '#FF1493'][i],
                    boxShadow: `0 0 20px ${['#00D4FF', '#39FF14', '#BF00FF', '#FF1493'][i]}`,
                  }}
                  animate={{
                    x: [0, Math.cos(i * Math.PI / 2) * 150, 0],
                    y: [0, Math.sin(i * Math.PI / 2) * 150, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: i * 2,
                    ease: 'linear',
                  }}
                  initial={{ 
                    left: '50%', 
                    top: '50%',
                    marginLeft: -8,
                    marginTop: -8,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#060912] to-transparent" />
    </section>
  );
};

export default Hero;
