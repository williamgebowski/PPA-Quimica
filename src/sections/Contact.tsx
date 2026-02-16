import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  MessageCircle,
  Clock,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'WhatsApp',
      value: '+55 (11) 99999-9999',
      description: 'Atendimento rápido via WhatsApp',
      color: '#25D366',
      action: 'https://wa.me/5511999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'contato@ppaquimica.com.br',
      description: 'Envie sua solicitação por e-mail',
      color: '#00D4FF',
      action: 'mailto:contato@ppaquimica.com.br',
    },
    {
      icon: MapPin,
      title: 'Localização',
      value: 'São Paulo, SP - Brasil',
      description: 'Atendimento em todo o território nacional',
      color: '#FF1493',
      action: '#',
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      value: 'Seg - Sex: 8h às 18h',
      description: 'Atendimento comercial',
      color: '#FF8C00',
      action: '#',
    },
  ];

  return (
    <section id="contato" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 100%, rgba(0, 212, 255, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 0%, rgba(191, 0, 255, 0.06) 0%, transparent 40%),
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
            <MessageCircle className="w-4 h-4 text-neon-blue" />
            <span className="text-sm text-white/70 font-rajdhani">Entre em Contato</span>
          </motion.div>

          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Solicite um </span>
            <span className="text-gradient">Orçamento</span>
          </h2>

          <p className="text-lg text-white/60 max-w-3xl mx-auto font-rajdhani">
            Entre em contato conosco e descubra como podemos ajudar no seu projeto
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-orbitron text-2xl font-bold text-white mb-6">
              Canais de Atendimento
            </h3>

            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.action}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="group flex items-center gap-4 p-4 glass-card rounded-xl hover:border-opacity-50 transition-all duration-300"
                  style={{ borderColor: `${info.color}30` }}
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${info.color}20, ${info.color}10)`,
                      boxShadow: `0 0 20px ${info.color}20`,
                    }}
                  >
                    <info.icon className="w-6 h-6" style={{ color: info.color }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-orbitron text-white font-semibold text-sm">{info.title}</h4>
                    <p className="text-white font-medium">{info.value}</p>
                    <p className="text-white/50 text-xs font-rajdhani">{info.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r from-[#25D366] to-[#128C7E] rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-[#25D366]/30 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Falar no WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card-strong rounded-2xl p-6 lg:p-8">
              <h3 className="font-orbitron text-xl font-bold text-white mb-6">
                Formulário de Contato
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white/70 font-rajdhani">
                      Nome completo
                    </Label>
                    <Input
                      id="name"
                      placeholder="Seu nome"
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/70 font-rajdhani">
                      E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white/70 font-rajdhani">
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-white/70 font-rajdhani">
                      Empresa
                    </Label>
                    <Input
                      id="company"
                      placeholder="Nome da empresa"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="product" className="text-white/70 font-rajdhani">
                    Produto de interesse
                  </Label>
                  <Input
                    id="product"
                    placeholder="Qual produto você procura?"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white/70 font-rajdhani">
                    Mensagem
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Descreva sua necessidade..."
                    rows={4}
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-blue focus:ring-neon-blue/20 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full py-6 bg-gradient-to-r from-neon-blue to-electric-purple hover:shadow-neon transition-all duration-300 text-white font-semibold"
                >
                  {isSubmitting ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : isSubmitted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Enviado com sucesso!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Enviar mensagem
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-electric-purple flex items-center justify-center">
                <span className="text-white font-orbitron font-bold text-lg">P</span>
              </div>
              <span className="font-orbitron text-xl font-bold">
                <span className="text-white">PPA</span>
                <span className="text-neon-blue"> Química</span>
              </span>
            </div>

            {/* Copyright */}
            <p className="text-white/40 text-sm font-rajdhani text-center">
              © 2024 PPA Química. Todos os direitos reservados.
            </p>

            {/* Links */}
            <div className="flex items-center gap-6">
              {['Início', 'Produtos', 'Contato'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/40 hover:text-white text-sm font-rajdhani transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
