import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeroCarousel } from './HeroCarousel';
import { DownloadModal } from './DownloadModal';
import { Input } from './ui/input';
import { ArrowRight, Users, TrendingUp, Shield, Award, Target, CheckCircle, Calculator, FileText, Briefcase, PiggyBank, Scale, Star, Download, Phone, Mail, BookOpen, BarChart3, Eye, DollarSign, Building2, TrendingDown, Zap, Activity } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const [downloadModal, setDownloadModal] = useState({ isOpen: false, title: '', description: '' });
  
  const services = [
    {
      title: 'Contabilidade',
      description: 'Nós ajudamos a reduzir impostos e cuidamos da sua contabilidade para você focar no negócio.',
      icon: Building2,
      color: 'from-[#040F5C] to-[#4A90E2]',
      id: 'contabilidade'
    },
    {
      title: 'Consultoria Fiscal',
      description: 'Cumprimento fiscal completo para proteger a sua empresa e maximizar benefícios.',
      icon: TrendingDown,
      color: 'from-[#E6611C] to-[#D4571A]',
      id: 'consultoria-fiscal'
    },
    {
      title: 'Auditoria',
      description: 'Auditoria rigorosa e transparente para garantir conformidade e credibilidade.',
      icon: Shield,
      color: 'from-[#040F5C] to-[#4A90E2]',
      id: 'auditoria'
    },
    {
      title: 'Gestão Financeira',
      description: 'Planeamento estratégico e gestão eficiente dos recursos da sua empresa.',
      icon: Activity,
      color: 'from-[#E6611C] to-[#D4571A]',
      id: 'gestao-financeira'
    }
  ];

  const carouselSlides = [
    {
      id: 1,
      title: "Simplifique sua Contabilidade",
      description: "Cuidamos da sua contabilidade para você focar no crescimento do seu negócio",
      image: "",
      gradient: "from-[#040F5C] to-[#4A90E2]"
    },
    {
      id: 2,
      title: "Auditoria Profissional para sua Empresa",
      description: "Garantia de conformidade e credibilidade para seu negócio",
      image: "",
      gradient: "from-[#E6611C] to-[#D4571A]"
    },
    {
      id: 3,
      title: "Consultoria Fiscal Estratégica",
      description: "Maximize benefícios e reduza custos com nossos especialistas",
      image: "",
      gradient: "from-[#040F5C] via-[#4A90E2] to-[#E6611C]"
    }
  ];

  const clientLogos = [
    { name: 'Alvenita Comércio Indústria LDA', logo: 'A' },
    { name: 'Fazenda Martins Rabelo', logo: 'FMR' },
    { name: 'Centro Médico Abimael', logo: 'CMA' },
    { name: 'I4B Comption', logo: 'I4B' },
    { name: 'Cooperativa Agrícola', logo: 'CA' },
    { name: 'Condomínio Elite', logo: 'CE' }
  ];

  const testimonials = [
    {
      company: 'Alvenita Comércio Indústria LDA',
      logo: 'A',
      text: 'Reduzimos nossa carga fiscal em 30%.',
      rating: 5
    },
    {
      company: 'Fazenda Martins Rabelo',
      logo: 'FMR',
      text: 'Regularizamos 5 anos de contabilidade em 3 meses — sem multas.',
      rating: 5
    },
    {
      company: 'Centro Médico Abimael',
      logo: 'CMA',
      text: 'Automatizamos relatórios, reduzindo fechamento de 5 para 2 dias.',
      rating: 5
    },
    {
      company: 'IIB Comption',
      logo: 'IIB',
      text: 'Regularização fiscal completa em tempo recorde.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Full Carousel */}
      <section className="relative overflow-hidden">
        <HeroCarousel slides={carouselSlides} onCtaClick={onPageChange} />
      </section>

      {/* Social Proof Section */}
      <section className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-8">
              <div className="bg-[#040F5C] text-white px-6 py-2 rounded-full">
                <span>+100 empresas atendidas desde 2019</span>
              </div>
            </div>
            
            <p className="text-[#666666] mb-8">Empresas que confiam na AC Proveitos</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {clientLogos.map((client, index) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="group cursor-pointer"
                >
                  <div className="w-16 h-16 mx-auto bg-gray-200 hover:bg-[#4A90E2] rounded-full flex items-center justify-center transition-all duration-300 group-hover:text-white">
                    <span className="text-lg font-bold">{client.logo}</span>
                  </div>
                  <p className="text-xs text-center mt-2 text-[#666666]">{client.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">Nossos Serviços</h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto leading-relaxed">
              Soluções completas em contabilidade e consultoria para o crescimento do seu negócio
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => onPageChange(`service-${service.id}`)}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white rounded-2xl group">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl mb-4 text-[#040F5C] group-hover:text-[#E6611C] transition-colors">{service.title}</h3>
                    <p className="text-[#666666] leading-relaxed">{service.description}</p>
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[#E6611C] text-sm">Saiba mais →</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Resource CTA */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <Download className="w-16 h-16 text-[#E6611C] mx-auto mb-6" />
            <h2 className="text-3xl mb-4 text-[#040F5C]">Guia Fiscal Gratuito</h2>
            <p className="text-xl text-[#666666] mb-8">
              Baixe nosso guia completo sobre benefícios fiscais em Angola
            </p>
            
            <div className="max-w-md mx-auto flex gap-4">
              <Input 
                placeholder="Seu melhor e-mail" 
                className="border-[#040F5C]/30 focus:border-[#040F5C]"
              />
              <Button 
                className="bg-[#E6611C] hover:bg-[#D4571A] text-white whitespace-nowrap"
                onClick={() => setDownloadModal({
                  isOpen: true,
                  title: 'Guia Fiscal Gratuito',
                  description: 'Guia completo sobre benefícios fiscais em Angola'
                })}
              >
                Baixe gratuitamente agora
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">Nossos Clientes</h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Empresas que confiam na AC Proveitos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.company}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="p-6 border border-[#4A90E2]/20 hover:border-[#4A90E2] shadow-sm hover:shadow-lg transition-all duration-300 bg-white rounded-xl">
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#0056A6] rounded-full flex items-center justify-center text-white font-bold">
                        {testimonial.logo}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-[#F7931E] fill-current" />
                          ))}
                        </div>
                        <p className="text-[#333333] mb-3 italic">"{testimonial.text}"</p>
                        <p className="text-[#666666] font-medium">{testimonial.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button 
              className="bg-[#F7931E] hover:bg-[#4A90E2] text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => onPageChange('contact')}
            >
              Agende sua consultoria gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Social Proof & Free Resources Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-20"
          >
            <div className="bg-gradient-to-br from-[#040F5C]/5 to-[#4A90E2]/5 rounded-2xl p-6">
              <div className="text-4xl text-[#040F5C] mb-2">100+</div>
              <div className="text-[#666666]">Empresas Atendidas</div>
            </div>
            <div className="bg-gradient-to-br from-[#E6611C]/5 to-[#D4571A]/5 rounded-2xl p-6">
              <div className="text-4xl text-[#E6611C] mb-2">5 Anos</div>
              <div className="text-[#666666]">de Experiência</div>
            </div>
            <div className="bg-gradient-to-br from-[#040F5C]/5 to-[#4A90E2]/5 rounded-2xl p-6">
              <div className="text-4xl text-[#040F5C] mb-2">98%</div>
              <div className="text-[#666666]">Satisfação</div>
            </div>
            <div className="bg-gradient-to-br from-[#E6611C]/5 to-[#D4571A]/5 rounded-2xl p-6">
              <div className="text-4xl text-[#E6611C] mb-2">24h</div>
              <div className="text-[#666666]">Resposta</div>
            </div>
          </motion.div>

          {/* Free Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-[#E6611C]/10 text-[#E6611C] px-6 py-3 rounded-full mb-6">
              <Download className="h-5 w-5 mr-2" />
              <span>Recursos Gratuitos</span>
            </div>
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">
              Materiais Exclusivos para Empresários
            </h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Baixe nossos guias especializados e transforme a gestão financeira da sua empresa hoje mesmo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Guia Completo: Contabilidade para PMEs em Angola",
                description: "Tudo que você precisa saber sobre obrigações fiscais e contábeis para pequenas e médias empresas.",
                icon: BookOpen,
                value: "Valor: AOA 50.000",
                image: "https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50YW50JTIwZmluYW5jaWFsJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc1ODc5MTQyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
              {
                title: "Checklist: Preparação para Auditoria Fiscal",
                description: "Lista completa de documentos e procedimentos para estar sempre preparado para auditorias.",
                icon: CheckCircle,
                value: "Valor: AOA 25.000",
                image: "https://images.unsplash.com/photo-1603201667106-0e3e0ae584c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODc4MjcxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
              {
                title: "Planilha: Controle de Fluxo de Caixa",
                description: "Ferramenta prática para monitorar entradas e saídas e tomar decisões financeiras assertivas.",
                icon: BarChart3,
                value: "Valor: AOA 30.000",
                image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0fGVufDF8fHx8MTc1ODc4MjA4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              }
            ].map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <Card className="h-full overflow-hidden border-0 shadow-lg group-hover:shadow-2xl transition-all duration-500 bg-white rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0056A6]/80 via-[#0056A6]/40 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-[#F7931E] text-white px-3 py-1 rounded-full text-sm font-medium">
                        GRÁTIS
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <resource.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg mb-3 text-[#0056A6] group-hover:text-[#F7931E] transition-colors">{resource.title}</h3>
                    <p className="text-[#666666] leading-relaxed mb-4">{resource.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#F7931E] line-through">{resource.value}</span>
                      <Button 
                        size="sm"
                        className="bg-[#040F5C] hover:bg-[#E6611C] text-white px-4 py-2 rounded-lg transition-all duration-300"
                        onClick={() => setDownloadModal({
                          isOpen: true,
                          title: resource.title,
                          description: resource.description
                        })}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Baixar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Lead Magnet CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-[#0056A6] to-[#F7931E] rounded-3xl p-8 text-white">
              <h3 className="text-2xl lg:text-3xl mb-4">Baixe Todos os Recursos por E-mail</h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Receba gratuitamente todos os nossos guias especializados e fique por dentro das melhores práticas contábeis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                  placeholder="Seu e-mail profissional" 
                  className="bg-white text-[#333333] border-0 rounded-xl"
                />
                <Button 
                  className="bg-white text-[#040F5C] hover:bg-gray-50 px-8 py-3 rounded-xl font-medium whitespace-nowrap"
                  onClick={() => setDownloadModal({
                    isOpen: true,
                    title: 'Todos os Recursos Gratuitos',
                    description: 'Receba gratuitamente todos os nossos guias especializados'
                  })}
                >
                  Quero Receber
                  <Mail className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm opacity-75 mt-4">
                Não enviamos spam. Seus dados estão seguros conosco.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl mb-4 text-[#0056A6]">Fale Connosco</h2>
              <p className="text-xl text-[#666666]">
                Estamos prontos para ajudar a sua empresa a crescer
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Input 
                  placeholder="Seu nome" 
                  className="border-[#4A90E2]/30 focus:border-[#4A90E2]"
                />
                <Input 
                  placeholder="Seu e-mail" 
                  type="email"
                  className="border-[#4A90E2]/30 focus:border-[#4A90E2]"
                />
              </div>
              <div className="space-y-4">
                <Input 
                  placeholder="Telefone" 
                  className="border-[#4A90E2]/30 focus:border-[#4A90E2]"
                />
                <Button 
                  className="w-full bg-[#F7931E] hover:bg-[#E6831A] text-white py-3 rounded-xl"
                  onClick={() => onPageChange('contact')}
                >
                  Solicitar Contacto
                  <Phone className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download Modal */}
      <DownloadModal
        isOpen={downloadModal.isOpen}
        onClose={() => setDownloadModal({ isOpen: false, title: '', description: '' })}
        resourceTitle={downloadModal.title}
        resourceDescription={downloadModal.description}
      />
    </div>
  );
}