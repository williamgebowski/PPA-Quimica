import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Microscope, Shield, Target, Award, CheckCircle2 } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Microscope,
      title: 'Tecnologia Avançada',
      description: 'Equipamentos de última geração para desenvolvimento e controle de qualidade.',
      color: '#00D4FF',
    },
    {
      icon: Shield,
      title: 'Controle de Qualidade',
      description: 'Processos rigorosos de testes e certificações internacionais.',
      color: '#39FF14',
    },
    {
      icon: Target,
      title: 'Precisão Técnica',
      description: 'Formulações exatas para atender especificações técnicas rigorosas.',
      color: '#BF00FF',
    },
    {
      icon: Award,
      title: 'Excelência Premium',
      description: 'Compromisso com a mais alta qualidade em cada produto.',
      color: '#FF1493',
    },
  ];

  const stats = [
    { value: '15+', label: 'Anos de Experiência' },
    { value: '500+', label: 'Clientes Atendidos' },
    { value: '50+', label: 'Produtos no Portfólio' },
    { value: '99%', label: 'Satisfação dos Clientes' },
  ];

  return (
    <section id="sobre" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 30% 20%, rgba(0, 212, 255, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, rgba(191, 0, 255, 0.06) 0%, transparent 50%),
              #060912
            `,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-neon-blue/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
            <span className="text-sm text-white/70 font-rajdhani">Quem Somos</span>
          </motion.div>

          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Sobre a </span>
            <span className="text-gradient">PPA Química</span>
          </h2>

          <p className="text-lg text-white/60 max-w-3xl mx-auto font-rajdhani">
            Há mais de 15 anos desenvolvendo soluções químicas inovadoras para a indústria,
            combinando tecnologia de ponta com expertise técnica.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              {/* Abstract Lab Visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-card-bg to-darker-bg">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="300" height="300" viewBox="0 0 300 300" className="opacity-60">
                    {/* Central Hexagon */}
                    <motion.polygon
                      points="150,50 250,100 250,200 150,250 50,200 50,100"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      style={{ transformOrigin: '150px 150px' }}
                    />
                    <motion.polygon
                      points="150,80 220,115 220,185 150,220 80,185 80,115"
                      fill="none"
                      stroke="#BF00FF"
                      strokeWidth="1.5"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                      style={{ transformOrigin: '150px 150px' }}
                    />
                    
                    {/* Connection Lines */}
                    <line x1="150" y1="50" x2="150" y2="80" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    <line x1="250" y1="100" x2="220" y2="115" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    <line x1="250" y1="200" x2="220" y2="185" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    <line x1="150" y1="250" x2="150" y2="220" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    <line x1="50" y1="200" x2="80" y2="185" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    <line x1="50" y1="100" x2="80" y2="115" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
                    
                    {/* Center Atom */}
                    <circle cx="150" cy="150" r="20" fill="#00D4FF" opacity="0.3" />
                    <circle cx="150" cy="150" r="10" fill="#39FF14" opacity="0.5" />
                    
                    {/* Orbiting Electrons */}
                    {[0, 1, 2].map((i) => (
                      <motion.circle
                        key={i}
                        r="4"
                        fill={['#00D4FF', '#39FF14', '#BF00FF'][i]}
                        animate={{
                          cx: [150 + 60 * Math.cos(i * 2.09), 150 + 60 * Math.cos(i * 2.09 + Math.PI)],
                          cy: [150 + 60 * Math.sin(i * 2.09), 150 + 60 * Math.sin(i * 2.09 + Math.PI)],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatType: 'reverse',
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </svg>
                </div>
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-8 -right-4 lg:right-8 glass-card-strong rounded-xl p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue to-electric-purple flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-orbitron">ISO 9001</div>
                  <div className="text-sm text-white/50 font-rajdhani">Certificada</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="font-orbitron text-2xl lg:text-3xl font-bold text-white">
              Tecnologia e Inovação em <span className="text-neon-blue">Cada Fórmula</span>
            </h3>

            <p className="text-white/60 font-rajdhani text-lg leading-relaxed">
              A PPA Química é uma empresa especializada no desenvolvimento e fabricação 
              de tintas UV, resinas industriais e soluções químicas de alta performance. 
              Nossa equipe de químicos e engenheiros trabalha continuamente para criar 
              produtos que atendam às mais exigentes especificações do mercado industrial.
            </p>

            <p className="text-white/60 font-rajdhani text-lg leading-relaxed">
              Contamos com laboratório próprio equipado com tecnologia de ponta, 
              permitindo o desenvolvimento de produtos customizados e o controle 
              rigoroso de qualidade em cada etapa do processo produtivo.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                'Laboratório próprio',
                'Equipe especializada',
                'Produtos customizados',
                'Suporte técnico dedicado',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-neon-blue" />
                  </div>
                  <span className="text-white/70 font-rajdhani">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group glass-card rounded-xl p-6 hover:border-opacity-50 transition-all duration-300"
              style={{ borderColor: `${feature.color}30` }}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                  boxShadow: `0 0 20px ${feature.color}20`,
                }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h4 className="font-orbitron text-lg font-semibold text-white mb-2">
                {feature.title}
              </h4>
              <p className="text-white/50 text-sm font-rajdhani leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="glass-card-strong rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="font-orbitron text-3xl lg:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-white/50 text-sm font-rajdhani">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
