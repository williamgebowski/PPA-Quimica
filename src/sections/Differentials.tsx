import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Microscope, 
  Award, 
  Clock,
  Users,
  TrendingUp,
  Star
} from 'lucide-react';

const Differentials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const differentials = [
    {
      id: 1,
      title: 'Alta Resistência Química',
      description: 'Nossos produtos são formulados para resistir aos mais diversos agentes químicos, garantindo durabilidade e performance em ambientes desafiadores.',
      icon: ShieldCheck,
      color: '#00D4FF',
    },
    {
      id: 2,
      title: 'Performance Industrial',
      description: 'Desenvolvidos para atender às exigências da indústria moderna, com alta produtividade e resultados consistentes em escala.',
      icon: Zap,
      color: '#39FF14',
    },
    {
      id: 3,
      title: 'Tecnologia UV Avançada',
      description: 'Pioneiros em sistemas de cura UV, oferecemos produtos com secagem instantânea, baixo consumo de energia e acabamento superior.',
      icon: Microscope,
      color: '#BF00FF',
    },
    {
      id: 4,
      title: 'Controle de Qualidade Rigoroso',
      description: 'Cada lote passa por testes exaustivos em nosso laboratório próprio, garantindo consistência e conformidade com especificações.',
      icon: Award,
      color: '#FF1493',
    },
    {
      id: 5,
      title: 'Produção Especializada',
      description: 'Equipamentos modernos e equipe técnica qualificada permitem a produção de lotes customizados com agilidade e precisão.',
      icon: Clock,
      color: '#FF8C00',
    },
    {
      id: 6,
      title: 'Suporte Técnico Dedicado',
      description: 'Nossa equipe de especialistas acompanha cada projeto, oferecendo consultoria técnica e suporte contínuo aos nossos clientes.',
      icon: Users,
      color: '#00FFFF',
    },
  ];

  const highlights = [
    {
      icon: TrendingUp,
      title: 'Inovação Constante',
      description: 'Investimento contínuo em P&D',
    },
    {
      icon: Star,
      title: 'Excelência Premium',
      description: 'Padrões internacionais de qualidade',
    },
  ];

  return (
    <section id="diferenciais" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, rgba(255, 20, 147, 0.06) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(255, 140, 0, 0.05) 0%, transparent 50%),
              #060912
            `,
          }}
        />
        
        {/* Animated Circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-white/5"
              style={{
                width: 300 + i * 200,
                height: 300 + i * 200,
                left: '50%',
                top: '50%',
                marginLeft: -(150 + i * 100),
                marginTop: -(150 + i * 100),
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30 + i * 10, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-magenta/30 mb-6"
          >
            <Star className="w-4 h-4 text-magenta" />
            <span className="text-sm text-white/70 font-rajdhani">Por Que Nos Escolher</span>
          </motion.div>

          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Nossos </span>
            <span className="text-gradient">Diferenciais</span>
          </h2>

          <p className="text-lg text-white/60 max-w-3xl mx-auto font-rajdhani">
            O que nos torna referência no mercado de tintas e resinas industriais
          </p>
        </motion.div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {differentials.map((diff, index) => (
            <motion.div
              key={diff.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="group relative"
            >
              <div 
                className="relative glass-card rounded-xl p-6 h-full overflow-hidden transition-all duration-500 hover:border-opacity-50"
                style={{ borderColor: `${diff.color}30` }}
              >
                {/* Background Glow */}
                <div 
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                  style={{ background: diff.color }}
                />

                {/* Icon */}
                <div 
                  className="relative w-16 h-16 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ 
                    background: `linear-gradient(135deg, ${diff.color}25, ${diff.color}10)`,
                    boxShadow: `0 0 30px ${diff.color}20`,
                  }}
                >
                  <diff.icon className="w-8 h-8" style={{ color: diff.color }} />
                  
                  {/* Pulse Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    style={{ border: `2px solid ${diff.color}` }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                {/* Content */}
                <h3 className="font-orbitron text-lg font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {diff.title}
                </h3>

                <p className="text-white/50 text-sm font-rajdhani leading-relaxed">
                  {diff.description}
                </p>

                {/* Bottom Line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${diff.color}, transparent)`,
                  }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="glass-card-strong rounded-2xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div>
              <h3 className="font-orbitron text-2xl lg:text-3xl font-bold text-white mb-4">
                Compromisso com a <span className="text-neon-blue">Excelência</span>
              </h3>
              <p className="text-white/60 font-rajdhani text-lg leading-relaxed mb-8">
                Na PPA Química, cada produto é desenvolvido com dedicação total à qualidade 
                e inovação. Nosso compromisso vai além da entrega: buscamos ser parceiros 
                estratégicos no sucesso de nossos clientes.
              </p>

              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-electric-purple/20 flex items-center justify-center flex-shrink-0">
                      <highlight.icon className="w-6 h-6 text-neon-blue" />
                    </div>
                    <div>
                      <h4 className="font-orbitron text-white font-semibold">{highlight.title}</h4>
                      <p className="text-white/50 text-sm font-rajdhani">{highlight.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className="relative aspect-square max-w-sm mx-auto">
                {/* Central Element */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <svg width="280" height="280" viewBox="0 0 280 280" className="opacity-40">
                    <circle cx="140" cy="140" r="130" fill="none" stroke="#00D4FF" strokeWidth="1" strokeDasharray="20 10" />
                    <circle cx="140" cy="140" r="100" fill="none" stroke="#BF00FF" strokeWidth="1" strokeDasharray="10 15" />
                    <circle cx="140" cy="140" r="70" fill="none" stroke="#39FF14" strokeWidth="1" />
                  </svg>
                </motion.div>

                {/* Center Badge */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-32 h-32 rounded-2xl bg-gradient-to-br from-neon-blue to-electric-purple flex items-center justify-center"
                    animate={{ 
                      boxShadow: [
                        '0 0 30px rgba(0, 212, 255, 0.4)',
                        '0 0 50px rgba(0, 212, 255, 0.6)',
                        '0 0 30px rgba(0, 212, 255, 0.4)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Award className="w-16 h-16 text-white" />
                  </motion.div>
                </div>

                {/* Orbiting Dots */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      background: ['#00D4FF', '#39FF14', '#BF00FF', '#FF1493', '#FF8C00', '#00FFFF'][i],
                      left: '50%',
                      top: '50%',
                      marginLeft: -6,
                      marginTop: -6,
                    }}
                    animate={{
                      x: [0, Math.cos(i * Math.PI / 3) * 110, 0],
                      y: [0, Math.sin(i * Math.PI / 3) * 110, 0],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: 'linear',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Differentials;
