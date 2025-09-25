import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeroCarousel } from './HeroCarousel';
import { ArrowRight, Target, Eye, Heart, Shield, CheckCircle, Users, TrendingUp, Award, Star } from 'lucide-react';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const carouselSlides = [
    {
      id: 1,
      title: "Excelência em Consultoria Empresarial",
      description: "Anos de experiência transformando negócios em Angola",
      image: "",
      gradient: "from-[#040F5C] to-[#4A90E2]"
    },
    {
      id: 2,
      title: "Equipa Certificada e Especializada",
      description: "Profissionais qualificados pela Ordem dos Contabilistas",
      image: "",
      gradient: "from-[#E6611C] to-[#D4571A]"
    },
    {
      id: 3,
      title: "Crescimento Sustentável",
      description: "Promovemos o desenvolvimento responsável das empresas",
      image: "",
      gradient: "from-[#040F5C] via-[#4A90E2] to-[#E6611C]"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Profissionalismo',
      description: 'Actuamos com rigor, competência e dedicação, garantindo qualidade em cada serviço prestado.'
    },
    {
      icon: Award,
      title: 'Confiança e integridade ',
      description: 'Construímos relações sólidas, transparentes e éticas.'
    },
    {
      icon: Users,
      title: 'Comprometimento com os clientes',
      description: 'Asseguramos proximidade e acompanhamento contínuo.'
    },
    {
      icon: TrendingUp,
      title: 'Responsabilidade Social e Ambienta',
      description: 'Promovemos práticas sustentáveis que beneficiam a sociedade e o meio ambiente.'
    }
  ];

  const clients = [
    {
      name: 'Alvenita Comércio Indústria, LDA',
      logo: 'A',
      color: 'from-[#0056A6] to-[#4A90E2]',
      testimonial: 'Com a AC Proveitos, reduzimos nossa carga fiscal em 30% e ganhamos mais tempo para focar no crescimento. Criaram toda nossa estrutura contábil do zero.',
      director: 'Ana Costa, Directora Financeira',
      result: '30% redução fiscal',
      rating: 5
    },
    {
      name: 'Fazenda Martins Rabelo',
      logo: 'FMR',
      color: 'from-[#F7931E] to-[#E6831A]',
      testimonial: 'A consultoria nos ajudou a regularizar 5 anos de contabilidade em apenas 3 meses — sem multas! Profissionais excecionais.',
      director: 'João Martins, Proprietário',
      result: '5 anos regularizados em 3 meses',
      rating: 5
    },
    {
      name: 'Centro Médico Abimael',
      logo: 'CMA',
      color: 'from-[#4A90E2] to-[#0056A6]',
      testimonial: 'Implementaram um sistema que automatizou nossos relatórios financeiros, reduzindo o tempo de fechamento mensal de 5 para 2 dias.',
      director: 'Dr. Carlos Silva, Director Administrativo',
      result: '60% menos tempo de fechamento',
      rating: 5
    },
    {
      name: 'IIB Comption',
      logo: 'IIB',
      color: 'from-[#F7931E] to-[#E6831A]',
      testimonial: 'Resolveram nossa situação fiscal complexa em tempo recorde. Economizamos AOA 5.000.000 em multas potenciais.',
      director: 'Isabel Barbosa, CEO',
      result: 'AOA 5M economizados',
      rating: 5
    }
  ];

  const differentials = [
    'Equipa certificada pela Ordem dos Contabilistas de Angola',
    'Experiência consolidada em contabilidade e gestão',
    'Soluções personalizadas para cada cliente',
    'Rigor técnico e conformidade legal',
    'Foco em crescimento sustentável'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Full Carousel */}
      <section className="relative overflow-hidden">
        <HeroCarousel slides={carouselSlides} onCtaClick={onPageChange} />
      </section>

      {/* About Introduction */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-2 shadow-sm mb-6">
              <div className="w-2 h-2 bg-[#E6611C] rounded-full mr-2"></div>
              <span className="text-sm text-[#666666]">Conhece a nossa história</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl leading-tight text-[#040F5C] mb-6">
              Sobre <span className="text-[#E6611C]">Nós</span>
            </h1>
            <p className="text-xl text-[#666666] leading-relaxed max-w-4xl mx-auto">
              A A.C. PROVEITOS – Comércio e Prestação de Serviços (SU), Lda. é uma sociedade unipessoal por quotas, de direito privado angolano, devidamente constituída e registada nos termos da legislação em vigor.
              A sua sede está localizada na Província de Luanda, Município de Luanda, Distrito Urbano da Maianga, Bairro Mártires do Kifangondo, Rua nº 08, Casa nº 32.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1740042372484-67c211647db9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwY29uc3VsdGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTgzMDUwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Escritório AC Proveitos"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center bg-orange-50 text-[#E6611C] px-4 py-2 rounded-full">
                <Award className="h-5 w-5 mr-2" />
                <span>Consultores Certificados</span>
              </div>
              
              <h2 className="text-3xl lg:text-4xl text-[#040F5C]">
                <span className="text-[#E6611C]">Experiência</span> 
                {' '}e competência ao serviço do seu negócio
              </h2>
              
              <p className="text-lg text-[#666666] leading-relaxed">
             A AC Proveitos nasceu com o propósito de oferecer soluções inovadoras e de alto valor acrescentado para empresas em Angola.
Ao longo dos anos, evoluímos do Comércio Geral e Prestação de Serviços para nos tornarmos especialistas em consultoria contábil, fiscal e financeira, apoiando organizações na organização das finanças, cumprimento das obrigações legais e definição de estratégias de gestão sustentáveis.
              </p>
              
              <p className="text-lg text-[#666666] leading-relaxed">
                Com anos de experiência no mercado angolano, oferecemos soluções personalizadas que 
                respeitam as especificidades de cada empresa e promovem o crescimento sustentável.
              </p>

              <Button 
                className="bg-[#E6611C] hover:bg-[#D4571A] text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => onPageChange('contact')}
              >
                Agendar Consultoria Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">
              Os pilares da AC Proveitos
            </h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Construímos o futuro da sua empresa através de uma base sólida de valores e visão estratégica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: 'Missão',
                description: 'Prestar serviços de excelência no domínio do Comércio e da Prestação de Serviços, com ênfase na consultoria especializada, particularmente em contabilidade e gestão financeira, promovendo o fortalecimento institucional e a competitividade das empresas nacionais.',
                image: 'https://images.unsplash.com/photo-1742996111692-2d924f12a058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWxzJTIwbWVldGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTgzMDUwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
              },
              {
                title: 'Visão',
                description: 'Constituir-se como uma referência nacional em serviços de consultoria e soluções empresariais, distinguindo-se pela seriedade, inovação e pelo impacto positivo gerado no crescimento e sustentabilidade dos clientes.',
                image: 'https://images.unsplash.com/photo-1740042372484-67c211647db9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB0ZWFtJTIwY29uc3VsdGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTgzMDUwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
              },
              {
                title: 'Valores',
                description: 'Profissionalismo · Confiança e integridade · Comprometimento com os clientes· Responsabilidade social e ambiental',
                image: 'https://images.unsplash.com/photo-1668752432100-f9fc785fc8d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhY2NvdW50YW50JTIwZmluYW5jaWFsJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc1ODMwNTA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Card className="h-full overflow-hidden border border-[#4A90E2]/20 hover:border-[#4A90E2] shadow-lg group-hover:shadow-2xl transition-all duration-500 bg-white rounded-xl">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0056A6]/80 via-[#0056A6]/40 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-2xl text-white font-semibold">{item.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-[#666666] leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#4A90E2] rounded-2xl mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg mb-3 text-[#0056A6]">{value.title}</h3>
                <p className="text-[#666666] text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#0056A6]">Diferenciais</h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              O que nos distingue no mercado angolano de consultoria empresarial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentials.map((differential, index) => (
              <motion.div
                key={differential}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="p-6 h-full text-center bg-white border border-[#4A90E2]/20 hover:border-[#4A90E2] shadow-lg group-hover:shadow-xl transition-all duration-300 rounded-xl">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-12 h-12 bg-[#F7931E] rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <p className="text-[#333333] leading-relaxed">{differential}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-gradient-to-br from-[#F5F7FA] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-[#F7931E]/10 text-[#F7931E] px-6 py-3 rounded-full mb-6">
              <Users className="h-5 w-5 mr-2" />
              <span>Casos de Sucesso</span>
            </div>
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#0056A6]">Nossos Clientes</h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Conheça empresas que confiam na AC Proveitos para acelerar seu crescimento com resultados mensuráveis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="p-8 h-full bg-white border-0 shadow-xl group-hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F7931E]/10 to-[#0056A6]/10 rounded-full -translate-y-16 translate-x-16"></div>
                  
                  <div className="relative z-10">
                    {/* Header with Logo and Rating */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${client.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <span className="text-white font-bold text-xl">{client.logo}</span>
                        </div>
                        <div>
                          <h3 className="text-xl text-[#0056A6] group-hover:text-[#F7931E] transition-colors duration-300">{client.name}</h3>
                          <div className="flex space-x-1 mt-1">
                            {[...Array(client.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-[#F7931E] fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="bg-[#F7931E]/10 text-[#F7931E] px-3 py-1 rounded-full text-sm font-medium">
                          {client.result}
                        </div>
                      </div>
                    </div>

                    {/* Testimonial */}
                    <blockquote className="text-[#666666] italic leading-relaxed mb-6 text-lg">
                      "{client.testimonial}"
                    </blockquote>

                    {/* Director */}
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-[#0056A6] font-medium">{client.director}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl text-[#0056A6] mb-2">100+</div>
                <div className="text-[#666666]">Empresas Atendidas</div>
              </div>
              <div>
                <div className="text-4xl text-[#F7931E] mb-2">5 Anos</div>
                <div className="text-[#666666]">de Experiência</div>
              </div>
              <div>
                <div className="text-4xl text-[#0056A6] mb-2">98%</div>
                <div className="text-[#666666]">Satisfação dos Clientes</div>
              </div>
              <div>
                <div className="text-4xl text-[#F7931E] mb-2">24h</div>
                <div className="text-[#666666]">Tempo de Resposta</div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-[#0056A6] to-[#F7931E] rounded-3xl p-8 text-white">
              <h3 className="text-2xl lg:text-3xl mb-4">Quer resultados como esses?</h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Junte-se a mais de 100 empresas que já transformaram suas finanças com a AC Proveitos.
              </p>
              <Button 
                size="lg"
                className="bg-white text-[#0056A6] hover:bg-gray-50 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => onPageChange('contact')}
              >
                Agende sua consultoria gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}