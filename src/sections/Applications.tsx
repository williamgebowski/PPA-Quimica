import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Car, 
  Cpu, 
  Package, 
  Settings, 
  Factory,
  ArrowUpRight
} from 'lucide-react';

const Applications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const applications = [
    {
      id: 1,
      title: 'Indústria Automotiva',
      description: 'Tintas e vernizes para componentes internos e externos de veículos, com resistência a intempéries e UV.',
      icon: Car,
      color: '#00D4FF',
      image: 'automotivo',
      stats: ['Resistência térmica', 'Proteção UV', 'Acabamento premium'],
    },
    {
      id: 2,
      title: 'Plásticos Técnicos',
      description: 'Soluções especializadas para termoplásticos de engenharia com alta performance e durabilidade.',
      icon: Factory,
      color: '#39FF14',
      image: 'plasticos',
      stats: ['Aderência superior', 'Resistência química', 'Versatilidade'],
    },
    {
      id: 3,
      title: 'Eletrônicos',
      description: 'Acabamentos de precisão para dispositivos eletrônicos, garantindo proteção e estética.',
      icon: Cpu,
      color: '#BF00FF',
      image: 'eletronicos',
      stats: ['Isolamento elétrico', 'Precisão milimétrica', 'Proteção ESD'],
    },
    {
      id: 4,
      title: 'Embalagens',
      description: 'Tintas para rotografia e impressão em embalagens de diversos materiais e formatos.',
      icon: Package,
      color: '#FF1493',
      image: 'embalagens',
      stats: ['Alta velocidade', 'Definição precisa', 'Compatibilidade'],
    },
    {
      id: 5,
      title: 'Componentes Industriais',
      description: 'Proteção e acabamento para peças industriais com resistência mecânica e química.',
      icon: Settings,
      color: '#FF8C00',
      image: 'industrial',
      stats: ['Resistência mecânica', 'Proteção anticorrosiva', 'Durabilidade'],
    },
  ];

  return (
    <section id="aplicacoes" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 50%, rgba(57, 255, 20, 0.05) 0%, transparent 60%),
              radial-gradient(ellipse at 30% 80%, rgba(0, 212, 255, 0.06) 0%, transparent 50%),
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-acid-green/30 mb-6"
          >
            <Factory className="w-4 h-4 text-acid-green" />
            <span className="text-sm text-white/70 font-rajdhani">Onde Atuamos</span>
          </motion.div>

          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Áreas de </span>
            <span className="text-gradient-green">Aplicação</span>
          </h2>

          <p className="text-lg text-white/60 max-w-3xl mx-auto font-rajdhani">
            Nossos produtos atendem às mais diversas indústrias, 
            oferecendo soluções customizadas para cada necessidade específica.
          </p>
        </motion.div>

        {/* Applications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="group relative"
            >
              <div 
                className="relative glass-card rounded-xl overflow-hidden h-full transition-all duration-500 hover:border-opacity-50"
                style={{ borderColor: `${app.color}30` }}
              >
                {/* Background Gradient */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${app.color}08 0%, transparent 60%)`,
                  }}
                />

                {/* Top Accent Line */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ background: app.color }}
                />

                {/* Content */}
                <div className="relative z-10 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        background: `linear-gradient(135deg, ${app.color}20, ${app.color}10)`,
                        boxShadow: `0 0 20px ${app.color}20`,
                      }}
                    >
                      <app.icon className="w-7 h-7" style={{ color: app.color }} />
                    </div>
                    <motion.div
                      className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ArrowUpRight className="w-4 h-4" style={{ color: app.color }} />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="font-orbitron text-xl font-semibold text-white mb-3 group-hover:text-gradient-green transition-all duration-300">
                    {app.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm font-rajdhani leading-relaxed mb-5">
                    {app.description}
                  </p>

                  {/* Stats */}
                  <div className="space-y-2">
                    {app.stats.map((stat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div 
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: app.color }}
                        />
                        <span className="text-xs text-white/60 font-rajdhani">{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Glow */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(to top, ${app.color}10, transparent)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '5', label: 'Setores Atendidos', color: '#00D4FF' },
            { value: '500+', label: 'Clientes Satisfeitos', color: '#39FF14' },
            { value: '50+', label: 'Soluções', color: '#BF00FF' },
            { value: '15+', label: 'Anos de Experiência', color: '#FF1493' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="text-center p-6 glass-card rounded-xl"
            >
              <div 
                className="font-orbitron text-3xl lg:text-4xl font-bold mb-2"
                style={{ 
                  background: `linear-gradient(135deg, ${stat.color}, white)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {stat.value}
              </div>
              <div className="text-white/50 text-sm font-rajdhani">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Applications;
