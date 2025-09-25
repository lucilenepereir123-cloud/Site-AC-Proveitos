import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, CheckCircle, Clock, Users, Shield, Star, Phone, Mail } from 'lucide-react';
import { HeroCarousel } from './HeroCarousel';

interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<any>;
  benefits: string[];
  process: string[];
  documents: string[];
  price: string;
  duration: string;
  testimonials?: {
    company: string;
    text: string;
    result: string;
  }[];
}

interface ServiceDetailPageProps {
  serviceId: string;
  onPageChange: (page: string) => void;
}

export function ServiceDetailPage({ serviceId, onPageChange }: ServiceDetailPageProps) {
  const services: Record<string, ServiceDetail> = {
    'contabilidade': {
      id: 'contabilidade',
      title: 'Contabilidade Empresarial',
      subtitle: 'Gestão contábil completa para o crescimento do seu negócio',
      description: 'Oferecemos serviços completos de contabilidade empresarial, desde o registo inicial até relatórios financeiros detalhados. Nossa equipe especializada garante conformidade fiscal e otimização de custos.',
      icon: CheckCircle,
      benefits: [
        'Redução de impostos em até 30%',
        'Conformidade fiscal garantida',
        'Relatórios financeiros mensais',
        'Assessoria contábil especializada',
        'Digitalização de processos',
        'Suporte fiscal completo'
      ],
      process: [
        'Análise da situação atual da empresa',
        'Configuração do plano contábil',
        'Registo e processamento de documentos',
        'Elaboração de demonstrações financeiras',
        'Cumprimento de obrigações fiscais',
        'Relatórios e análises mensais'
      ],
      documents: [
        'Estatutos da empresa',
        'Certidão comercial',
        'Documentos dos sócios',
        'Contratos e faturas',
        'Extratos bancários',
        'Documentos fiscais anteriores'
      ],
      price: 'Desde AOA 45.000/mês',
      duration: 'Serviço contínuo',
      testimonials: [
        {
          company: 'Alvenita Comércio Indústria LDA',
          text: 'A AC Proveitos revolucionou nossa gestão contábil',
          result: 'Redução de 30% nos impostos'
        },
        {
          company: 'Fazenda Martins Rabelo',
          text: 'Regularização completa sem complicações',
          result: '5 anos regularizados em 3 meses'
        }
      ]
    },
    'consultoria-fiscal': {
      id: 'consultoria-fiscal',
      title: 'Consultoria Fiscal',
      subtitle: 'Otimização fiscal e conformidade legal para sua empresa',
      description: 'Consultoria especializada em legislação fiscal angolana, oferecendo estratégias para redução de carga tributária e garantindo total conformidade com as obrigações legais.',
      icon: Shield,
      benefits: [
        'Redução legal da carga fiscal',
        'Planejamento tributário estratégico',
        'Conformidade com legislação',
        'Prevenção de multas e penalidades',
        'Assessoria em auditorias fiscais',
        'Orientação em investimentos'
      ],
      process: [
        'Diagnóstico fiscal da empresa',
        'Identificação de oportunidades',
        'Elaboração de estratégia fiscal',
        'Implementação de medidas',
        'Acompanhamento e monitorização',
        'Relatórios de resultados'
      ],
      documents: [
        'Declarações fiscais anteriores',
        'Demonstrações financeiras',
        'Contratos e acordos',
        'Documentos de investimentos',
        'Correspondência fiscal',
        'Registos contábeis'
      ],
      price: 'Desde AOA 65.000/mês',
      duration: '6-12 meses',
      testimonials: [
        {
          company: 'Centro Médico Abimael',
          text: 'Estratégia fiscal que transformou nossos resultados',
          result: 'Economia de AOA 2M anuais'
        }
      ]
    },
    'auditoria': {
      id: 'auditoria',
      title: 'Auditoria Empresarial',
      subtitle: 'Auditoria independente para transparência e credibilidade',
      description: 'Serviços de auditoria independente que garantem a transparência financeira e operacional da sua empresa, aumentando a credibilidade junto a investidores e parceiros.',
      icon: Shield,
      benefits: [
        'Transparência financeira',
        'Credibilidade empresarial',
        'Identificação de riscos',
        'Melhoria de processos',
        'Conformidade regulamentar',
        'Relatórios independentes'
      ],
      process: [
        'Planeamento da auditoria',
        'Avaliação de controles internos',
        'Teste de procedimentos',
        'Análise de demonstrações',
        'Identificação de não conformidades',
        'Relatório final e recomendações'
      ],
      documents: [
        'Demonstrações financeiras',
        'Livros contábeis',
        'Documentos de suporte',
        'Políticas e procedimentos',
        'Contratos significativos',
        'Correspondência legal'
      ],
      price: 'Desde AOA 120.000',
      duration: '2-4 meses',
      testimonials: [
        {
          company: 'IIB Comption',
          text: 'Auditoria rigorosa que nos deu total confiança',
          result: 'Certificação sem ressalvas'
        }
      ]
    },
    'gestao-financeira': {
      id: 'gestao-financeira',
      title: 'Gestão Financeira',
      subtitle: 'Planeamento e controle financeiro estratégico',
      description: 'Gestão financeira completa incluindo planeamento estratégico, controle de fluxo de caixa, análise de investimentos e otimização de recursos financeiros.',
      icon: CheckCircle,
      benefits: [
        'Controle de fluxo de caixa',
        'Planeamento financeiro estratégico',
        'Análise de investimentos',
        'Otimização de recursos',
        'Relatórios gerenciais',
        'Assessoria em decisões financeiras'
      ],
      process: [
        'Diagnóstico financeiro',
        'Definição de objetivos',
        'Implementação de controles',
        'Monitorização de indicadores',
        'Análise de desvios',
        'Ajustes e otimizações'
      ],
      documents: [
        'Demonstrações financeiras',
        'Extratos bancários',
        'Orçamentos e previsões',
        'Contratos financeiros',
        'Relatórios de investimentos',
        'Análises de mercado'
      ],
      price: 'Desde AOA 55.000/mês',
      duration: 'Serviço contínuo',
      testimonials: [
        {
          company: 'Cooperativa Agrícola',
          text: 'Gestão financeira que nos permitiu crescer',
          result: 'Crescimento de 40% em 12 meses'
        }
      ]
    }
  };

  const service = services[serviceId];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-[#040F5C] mb-4">Serviço não encontrado</h2>
          <Button onClick={() => onPageChange('services')} className="bg-[#E6611C] hover:bg-[#D4571A] text-white">
            Voltar aos Serviços
          </Button>
        </div>
      </div>
    );
  }

  const carouselSlides = [
    {
      id: 1,
      title: service.title,
      description: service.subtitle,
      image: "",
      gradient: "from-[#040F5C] to-[#E6611C]"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <HeroCarousel slides={carouselSlides} onCtaClick={onPageChange} autoPlay={false} />
      </section>

      {/* Breadcrumb */}
      <section className="py-6 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <button 
              onClick={() => onPageChange('home')}
              className="text-[#666666] hover:text-[#040F5C] transition-colors"
            >
              Início
            </button>
            <span className="text-[#666666]">/</span>
            <button 
              onClick={() => onPageChange('services')}
              className="text-[#666666] hover:text-[#040F5C] transition-colors"
            >
              Serviços
            </button>
            <span className="text-[#666666]">/</span>
            <span className="text-[#040F5C]">{service.title}</span>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Button
                  onClick={() => onPageChange('services')}
                  variant="outline"
                  className="mb-6 border-[#040F5C]/20 text-[#040F5C] hover:bg-[#040F5C]/5"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar aos Serviços
                </Button>

                <h1 className="text-3xl lg:text-4xl text-[#040F5C] mb-4">{service.title}</h1>
                <p className="text-xl text-[#666666] mb-8 leading-relaxed">{service.description}</p>

                {/* Benefits */}
                <div className="mb-12">
                  <h2 className="text-2xl text-[#040F5C] mb-6">Benefícios do Serviço</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle className="h-5 w-5 text-[#E6611C] flex-shrink-0" />
                        <span className="text-[#333333]">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Process */}
                <div className="mb-12">
                  <h2 className="text-2xl text-[#040F5C] mb-6">Como Funciona</h2>
                  <div className="space-y-4">
                    {service.process.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-start space-x-4 p-4 bg-[#F5F7FA] rounded-lg"
                      >
                        <div className="w-8 h-8 bg-[#E6611C] text-white rounded-full flex items-center justify-center flex-shrink-0">
                          {index + 1}
                        </div>
                        <span className="text-[#333333] pt-1">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Required Documents */}
                <div>
                  <h2 className="text-2xl text-[#040F5C] mb-6">Documentos Necessários</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.documents.map((document, index) => (
                      <div key={index} className="flex items-center space-x-3 text-[#333333]">
                        <div className="w-2 h-2 bg-[#E6611C] rounded-full"></div>
                        <span>{document}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="sticky top-8 space-y-6"
              >
                {/* Service Info */}
                <Card className="border-[#040F5C]/20">
                  <CardContent className="p-6">
                    <h3 className="text-lg text-[#040F5C] mb-4">Informações do Serviço</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-[#E6611C]" />
                        <div>
                          <div className="text-sm text-[#666666]">Duração</div>
                          <div className="text-[#333333]">{service.duration}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Star className="h-5 w-5 text-[#E6611C]" />
                        <div>
                          <div className="text-sm text-[#666666]">Investimento</div>
                          <div className="text-[#333333]">{service.price}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-[#E6611C]" />
                        <div>
                          <div className="text-sm text-[#666666]">Especialistas</div>
                          <div className="text-[#333333]">Equipe dedicada</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact CTA */}
                <Card className="border-[#E6611C]/20 bg-gradient-to-br from-[#E6611C]/5 to-[#040F5C]/5">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg text-[#040F5C] mb-4">Precisa deste serviço?</h3>
                    <p className="text-[#666666] mb-6">
                      Fale connosco para uma avaliação gratuita e personalizada.
                    </p>
                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-[#E6611C] hover:bg-[#D4571A] text-white"
                        onClick={() => onPageChange('contact')}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Solicitar Orçamento
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full border-[#040F5C]/20 text-[#040F5C] hover:bg-[#040F5C]/5"
                        onClick={() => onPageChange('contact')}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Enviar Mensagem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Testimonials */}
                {service.testimonials && service.testimonials.length > 0 && (
                  <Card className="border-[#040F5C]/20">
                    <CardContent className="p-6">
                      <h3 className="text-lg text-[#040F5C] mb-4">Casos de Sucesso</h3>
                      <div className="space-y-4">
                        {service.testimonials.map((testimonial, index) => (
                          <div key={index} className="border-l-2 border-[#E6611C] pl-4">
                            <p className="text-[#333333] italic mb-2">"{testimonial.text}"</p>
                            <div className="text-sm text-[#666666]">{testimonial.company}</div>
                            <div className="text-sm text-[#E6611C] font-medium">{testimonial.result}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}