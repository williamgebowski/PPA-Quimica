import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Droplets, 
  Paintbrush, 
  Layers, 
  Sparkles, 
  Zap,
  FlaskConical,
  ChevronRight,
  Beaker,
  TestTube,
  Atom
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  icon: React.ElementType;
  category: string;
  color: string;
  features: string[];
}

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: 'Verniz UV Base e Top para Metalização em PS, ABS e PC',
      description: 'Sistema completo de verniz UV para metalização em termoplásticos de alta performance.',
      icon: Layers,
      category: 'Verniz UV',
      color: '#00D4FF',
      features: ['Alta aderência', 'Resistência química', 'Acabamento premium'],
    },
    {
      id: 2,
      name: 'Verniz UV Base e Top para Metalização em PP',
      description: 'Formulação específica para polipropileno com tratamento de superfície otimizado.',
      icon: Layers,
      category: 'Verniz UV',
      color: '#39FF14',
      features: ['Tratamento PP', 'Aderência superior', 'Durabilidade'],
    },
    {
      id: 3,
      name: 'Verniz UV Base e Top Flex para Metalização em TPU e PVC',
      description: 'Verniz flexível para aplicações em materiais elastoméricos e flexíveis.',
      icon: Droplets,
      category: 'Verniz UV',
      color: '#BF00FF',
      features: ['Flexibilidade', 'Resistência à tração', 'Elasticidade'],
    },
    {
      id: 4,
      name: 'Corante UV',
      description: 'Corantes de alta concentração para sistemas de cura UV com excelente estabilidade.',
      icon: Paintbrush,
      category: 'Corantes',
      color: '#FF1493',
      features: ['Alta concentração', 'Estabilidade UV', 'Variedade de cores'],
    },
    {
      id: 5,
      name: 'Tinta ABS e PS Tampografia',
      description: 'Tintas especializadas para processo de tampografia em termoplásticos.',
      icon: Beaker,
      category: 'Tampografia',
      color: '#00FFFF',
      features: ['Alta definição', 'Secagem rápida', 'Aderência perfeita'],
    },
    {
      id: 6,
      name: 'Verniz UV Base para Metalização Zamac e Top Zamac',
      description: 'Sistema específico para metalização em ligas de zinco (Zamac).',
      icon: FlaskConical,
      category: 'Verniz UV',
      color: '#FF8C00',
      features: ['Compatibilidade Zamac', 'Proteção anticorrosiva', 'Brilho intenso'],
    },
    {
      id: 7,
      name: 'Tinta Laca Prata PS, ABS e PP',
      description: 'Tintas laca com efeito metálico prata para diversos substratos plásticos.',
      icon: Sparkles,
      category: 'Tinta Laca',
      color: '#C0C0C0',
      features: ['Efeito metálico', 'Brilho espelhado', 'Cobertura uniforme'],
    },
    {
      id: 8,
      name: 'Tinta PU e Tinta PU Imersão',
      description: 'Tintas poliuretano de alta resistência para aplicação convencional e imersão.',
      icon: TestTube,
      category: 'Tinta PU',
      color: '#00D4FF',
      features: ['Alta resistência', 'Versatilidade', 'Acabamento profissional'],
    },
    {
      id: 9,
      name: 'Tinta para Rotografia',
      description: 'Tintas especializadas para processo de rotografia em embalagens.',
      icon: Atom,
      category: 'Rotografia',
      color: '#39FF14',
      features: ['Alta velocidade', 'Definição precisa', 'Compatibilidade'],
    },
    {
      id: 10,
      name: 'Policarbonato',
      description: 'Sistema completo de tintas e vernizes para aplicação em policarbonato.',
      icon: Zap,
      category: 'Especial',
      color: '#BF00FF',
      features: ['Aderência PC', 'Resistência térmica', 'Transparência'],
    },
    {
      id: 11,
      name: 'Tinta ABS e PS Fundo com Final Verniz UV',
      description: 'Sistema completo com fundo e acabamento em verniz UV para ABS e PS.',
      icon: Layers,
      category: 'Sistema Completo',
      color: '#FF1493',
      features: ['Sistema integrado', 'Processo otimizado', 'Custo-benefício'],
    },
  ];

  return (
    <section id="produtos" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 80% 30%, rgba(191, 0, 255, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 70%, rgba(0, 212, 255, 0.06) 0%, transparent 50%),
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-electric-purple/30 mb-6"
          >
            <FlaskConical className="w-4 h-4 text-electric-purple" />
            <span className="text-sm text-white/70 font-rajdhani">Nossos Produtos</span>
          </motion.div>

          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Linha de </span>
            <span className="text-gradient">Produtos</span>
          </h2>

          <p className="text-lg text-white/60 max-w-3xl mx-auto font-rajdhani">
            Soluções químicas completas para as mais diversas aplicações industriais, 
            desenvolvidas com tecnologia de ponta e rigoroso controle de qualidade.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.08 }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group relative"
            >
              <div 
                className="relative glass-card rounded-xl p-6 h-full overflow-hidden transition-all duration-500"
                style={{
                  borderColor: hoveredProduct === product.id ? `${product.color}50` : 'rgba(255,255,255,0.1)',
                }}
              >
                {/* Liquid Glow Effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${product.color}15, transparent 70%)`,
                  }}
                />

                {/* Animated Border */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: `inset 0 0 30px ${product.color}20, 0 0 30px ${product.color}15`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Category Badge */}
                  <div 
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
                    style={{ 
                      background: `${product.color}15`,
                      color: product.color,
                    }}
                  >
                    {product.category}
                  </div>

                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${product.color}20, ${product.color}10)`,
                      boxShadow: hoveredProduct === product.id ? `0 0 25px ${product.color}40` : 'none',
                    }}
                  >
                    <product.icon className="w-7 h-7" style={{ color: product.color }} />
                  </div>

                  {/* Title */}
                  <h3 className="font-orbitron text-lg font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-300 line-clamp-2">
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm font-rajdhani leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/60 font-rajdhani"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.div
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: product.color }}
                    whileHover={{ x: 5 }}
                  >
                    <span>Saiba mais</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Bottom Liquid Line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
                  style={{ background: product.color }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredProduct === product.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-white/50 font-rajdhani mb-6">
            Precisa de uma solução customizada para sua aplicação?
          </p>
          <motion.a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-neon-blue to-electric-purple rounded-xl text-white font-semibold hover:shadow-neon transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Fale com nossos especialistas</span>
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
