import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeroCarousel } from './HeroCarousel';
import { 
  ArrowRight, 
  Calculator, 
  TrendingUp, 
  Shield, 
  FileText, 
  PieChart, 
  Users, 
  CheckCircle, 
  Target,
  BarChart3,
  Globe,
  Lightbulb,
  PiggyBank,
  Briefcase,
  Scale
} from 'lucide-react';

interface ServicesPageProps {
  onPageChange: (page: string) => void;
}

export function ServicesPage({ onPageChange }: ServicesPageProps) {
  const carouselSlides = [
    {
      id: 1,
      title: "Cuidamos da sua contabilidade para você focar no negócio",
      description: "Serviços completos que poupam seu tempo e reduzem custos",
      image: "",
      gradient: "from-[#040F5C] to-[#4A90E2]"
    },
    {
      id: 2,
      title: "Reduzimos seus impostos de forma legal e segura",
      description: "Estratégias fiscais que aumentam sua margem de lucro",
      image: "",
      gradient: "from-[#E6611C] to-[#F7931E]"
    },
    {
      id: 3,
      title: "Transformamos dados em decisões inteligentes",
      description: "Relatórios que impulsionam o crescimento da sua empresa",
      image: "",
      gradient: "from-[#040F5C] via-[#4A90E2] to-[#E6611C]"
    }
  ];

  const mainServices = [
    {
      title: 'Contabilidade Completa',
      shortDescription: 'Nós cuidamos de toda a sua contabilidade para você focar no crescimento do negócio.',
      description: 'Elimine a dor de cabeça da contabilidade. Nossa equipe organiza, monitora e garante que tudo esteja sempre em dia - poupando seu tempo e evitando multas.',
      icon: Calculator,
      color: 'bg-[#040F5C]',
      benefits: 'Poupe até 20 horas por mês + Zero multas',
      image: 'https://images.unsplash.com/photo-1668752432100-f9fc785fc8d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhY2NvdW50YW50JTIwZmluYW5jaWFsJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc1ODMwNTA2MXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Organizamos todo o seu dossier contabilístico',
        'Reconciliações bancárias automáticas',
        'Regularizamos contabilidades em atraso (até 5 anos)',
        'Enviamos declarações fiscais em tempo real',
        'Relatórios mensais detalhados e claros'
      ]
    },
    {
      title: 'Redução de Impostos',
      shortDescription: 'Reduzimos seus impostos de forma 100% legal - você paga apenas o necessário.',
      description: 'Nossa estratégia fiscal inteligente já poupou milhões aos nossos clientes. Identifique todas as deduções possíveis e minimize sua carga tributária legalmente.',
      icon: PiggyBank,
      color: 'bg-[#E6611C]',
      benefits: 'Reduza impostos em até 30%',
      image: 'https://images.unsplash.com/photo-1742996111692-2d924f12a058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWxzJTIwbWVldGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTgzMDUwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Planejamento fiscal estratégico personalizado',
        'Identificação de todos os benefícios fiscais',
        'Submissão otimizada de IVA, IRT, IPU',
        'Gestão completa da Segurança Social',
        'Proteção total contra fiscalizações da AGT'
      ]
    },
    {
      title: 'Auditoria e Proteção',
      shortDescription: 'Protegemos sua empresa com auditorias que garantem transparência total.',
      description: 'Durma tranquilo sabendo que sua empresa está protegida. Nossas auditorias rigorosas identificam riscos antes que se tornem problemas.',
      icon: Shield,
      color: 'bg-[#040F5C]',
      benefits: 'Zero riscos + Credibilidade máxima',
      image: 'https://images.unsplash.com/photo-1740042372484-67c211647db9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwY29uc3VsdGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTgzMDUwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Auditoria externa independente e certificada',
        'Detecção precoce de riscos financeiros',
        'Relatórios de conformidade detalhados',
        'Fortalecimento da credibilidade empresarial',
        'Preparação para investidores e financiamentos'
      ]
    },
    {
      title: 'Inteligência Financeira',
      shortDescription: 'Transformamos seus dados em decisões que multiplicam seus lucros.',
      description: 'Pare de gerenciar no escuro. Nossa inteligência financeira revela exatamente onde sua empresa ganha e perde dinheiro, orientando decisões que geram resultados.',
      icon: TrendingUp,
      color: 'bg-[#E6611C]',
      benefits: 'Aumente lucros em até 40%',
      image: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwd29tYW4lMjBvZmZpY2V8ZW58MXx8fHwxNzU4MzA1MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Dashboards financeiros em tempo real',
        'Análise preditiva de fluxo de caixa',
        'Identificação de oportunidades de lucro',
        'KPIs estratégicos personalizados',
        'Consultoria executiva mensal incluída'
      ]
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Diagnóstico',
      description: 'Análise completa da situação atual da empresa e identificação de oportunidades'
    },
    {
      step: '02',
      title: 'Planeamento',
      description: 'Desenvolvimento de estratégias personalizadas e planos de acção'
    },
    {
      step: '03',
      title: 'Implementação',
      description: 'Execução das soluções com rigor técnico e acompanhamento contínuo'
    },
    {
      step: '04',
      title: 'Monitorização',
      description: 'Acompanhamento dos resultados e optimização contínua dos processos'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel 
        slides={carouselSlides}
        onCtaClick={onPageChange}
      />

      {/* Main Services Cards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-[#E6611C]/10 text-[#E6611C] px-6 py-3 rounded-full mb-6">
              <Target className="h-5 w-5 mr-2" />
              <span>Soluções que Geram Resultados</span>
            </div>
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">
              Como Multiplicamos os Lucros da Sua Empresa
            </h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Cada serviço é projetado para reduzir custos, aumentar eficiência e impulsionar o crescimento do seu negócio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Card className="h-full border border-[#040F5C]/20 hover:border-[#040F5C] shadow-lg group-hover:shadow-2xl transition-all duration-500 bg-white rounded-xl overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040F5C]/80 via-[#040F5C]/40 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center`}>
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl text-[#040F5C]">{service.title}</h3>
                      <div className="bg-[#E6611C]/10 text-[#E6611C] px-3 py-1 rounded-full text-xs font-medium">
                        {service.benefits}
                      </div>
                    </div>
                    <p className="text-[#666666] mb-6 leading-relaxed">{service.shortDescription}</p>
                    
                    <ul className="space-y-3 mb-6">
                      {service.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <div className="w-5 h-5 bg-[#E6611C] rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <CheckCircle className="h-3 w-3 text-white" />
                          </div>
                          <span className="text-[#333333] text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-[#E6611C] hover:bg-[#D4571A] text-white transition-all duration-300"
                        onClick={() => onPageChange('contact')}
                      >
                        Quero Este Serviço
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full border-[#040F5C] text-[#040F5C] hover:bg-[#040F5C]/10 transition-all duration-300"
                        onClick={() => onPageChange('contact')}
                      >
                        Agendar Consultoria Gratuita
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">
              Como Ajudamos Sua Empresa
            </h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Cada serviço é adaptado às necessidades específicas da sua empresa, garantindo resultados eficazes.
            </p>
          </motion.div>

          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="overflow-hidden border border-[#040F5C]/20 shadow-lg hover:shadow-xl transition-all duration-300 bg-white rounded-xl">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 0 ? '' : 'lg:grid-cols-2'}`}>
                    <div className={`relative h-64 lg:h-auto overflow-hidden ${index % 2 === 0 ? 'order-1' : 'order-2 lg:order-1'}`}>
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040F5C]/60 via-[#040F5C]/30 to-transparent"></div>
                    </div>
                    
                    <CardContent className={`p-8 flex flex-col justify-center ${index % 2 === 0 ? 'order-2' : 'order-1 lg:order-2'}`}>
                      <div className={`inline-flex items-center justify-center w-12 h-12 ${service.color} rounded-xl mb-4`}>
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl mb-4 text-[#040F5C]">{service.title}</h3>
                      <p className="text-[#666666] mb-6 leading-relaxed">{service.description}</p>
                      
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start space-x-3">
                            <div className="w-5 h-5 bg-[#E6611C] rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                              <CheckCircle className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-[#333333]">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <Button 
                        className="bg-[#E6611C] hover:bg-[#D4571A] text-white self-start"
                        onClick={() => onPageChange('contact')}
                      >
                        Saber Mais
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#040F5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6">
              Como Trabalhamos
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Nosso processo estruturado garante resultados eficazes e duradouros para sua empresa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-[#E6611C] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-white/30 -translate-x-4"></div>
                  )}
                </div>
                <h3 className="text-xl mb-3">{step.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center bg-gradient-to-br from-[#040F5C] to-[#4A90E2] rounded-3xl p-12 text-white"
          >
            <h2 className="text-3xl lg:text-4xl mb-6">
              Pronto para Transformar seu Negócio?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Entre em contacto connosco hoje e descubra como podemos ajudar a sua empresa a alcançar novos patamares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#E6611C] hover:bg-[#D4571A] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => onPageChange('contact')}
              >
                Marcar Reunião Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-[#040F5C] px-8 py-4 rounded-xl transition-all duration-300"
                onClick={() => onPageChange('about')}
              >
                Conhecer Nossa Equipa
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}