import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeroCarousel } from './HeroCarousel';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Calendar,
  ArrowRight,
  CheckCircle,
  Facebook,
  Linkedin,
  Instagram
} from 'lucide-react';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const carouselSlides = [
    {
      id: 1,
      title: "Entre em contacto connosco",
      description: "Estamos prontos para ajudar a sua empresa a crescer. Fale connosco hoje mesmo.",
      image: "",
      gradient: "from-[#040F5C] to-[#4A90E2]"
    },
    {
      id: 2,
      title: "Consultoria gratuita de 30 minutos",
      description: "Agende uma reunião sem compromisso e descubra como podemos transformar o seu negócio",
      image: "",
      gradient: "from-[#E6611C] to-[#F7931E]"
    },
    {
      id: 3,
      title: "Resposta garantida em 2 horas",
      description: "A nossa equipa está sempre disponível para esclarecer as suas dúvidas",
      image: "",
      gradient: "from-[#040F5C] via-[#4A90E2] to-[#E6611C]"
    }
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Ligue Agora',
      details: ['975 057 060'],
      description: 'Atendimento imediato durante horário comercial',
      cta: 'Ligar Agora',
      urgent: true
    },
    {
      icon: Mail,
      title: 'Email Profissional',
      details: ['a.cproveitos@gmail.com'],
      description: 'Resposta garantida em até 2 horas úteis',
      cta: 'Enviar Email',
      urgent: false
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Empresarial',
      details: ['975 057 060'],
      description: 'Converse diretamente conosco pelo WhatsApp',
      cta: 'Abrir WhatsApp',
      urgent: true
    },
    {
      icon: Calendar,
      title: 'Consultoria Gratuita',
      details: ['Agende uma reunião', 'Online ou Presencial'],
      description: 'Diagnóstico gratuito da sua situação fiscal',
      cta: 'Agendar Agora',
      urgent: true
    },
    {
      icon: MapPin,
      title: 'Visite Nosso Escritório',
      details: ['Bairro Mártires do Kifangondo', 'Rua nº 8, próxima à Mesquita – Luanda'],
      description: 'Atendimento presencial de Segunda a Sábado',
      cta: 'Ver no Mapa',
      urgent: false
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      details: ['Segunda - Sexta: 8h às 17h', 'Sábado: 8h às 12h'],
      description: 'Sempre disponíveis para ajudar sua empresa',
      cta: null,
      urgent: false
    }
  ];

  const services = [
    'Contabilidade',
    'Consultoria Fiscal',
    'Gestão de recursos Humanos',
    'Estudo de viabilidade',
    'Apoios e Benefícios Fiscais',
    'Outro'
  ];

  const reasons = [
    {
      icon: CheckCircle,
      title: 'Equipa Certificada',
      description: 'Consultores certificados pela Ordem dos Contabilistas de Angola'
    },
    {
      icon: CheckCircle,
      title: 'Experiência Consolidada',
      description: 'Mais de 25 anos de experiência em contabilidade e gestão'
    },
    {
      icon: CheckCircle,
      title: 'Soluções Personalizadas',
      description: 'Estratégias adaptadas às necessidades específicas de cada cliente'
    },
    {
      icon: CheckCircle,
      title: 'Rigor Técnico',
      description: 'Conformidade legal e crescimento sustentável garantidos'
    }
  ];

  const socialLinks = [

    { icon: Facebook, name: 'Facebook', url: 'https://www.facebook.com/ac.proveitos' },
    { icon: Instagram, name: 'Instagram', url: 'https://www.instagram.com/acproveitos?igsh=MTF6M3prcmk5YjA3eQ==' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel 
        slides={carouselSlides}
        onCtaClick={onPageChange}
      />

      {/* Contact Form and Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 shadow-xl border border-[#040F5C]/20 bg-white rounded-xl">
                <div className="mb-8">
                  <h2 className="text-3xl mb-4 text-[#040F5C]">Formulário de contacto</h2>
                  <p className="text-[#666666]">
                    Preencha o formulário abaixo e a nossa equipa entrará em contacto consigo em breve.
                  </p>
                </div>

                <form className="space-y-6">
                  <div>
                    <label className="block text-sm mb-2 text-[#333333] font-medium">Nome *</label>
                    <Input 
                      placeholder="O seu nome completo"
                      className="w-full border-[#040F5C]/30 focus:border-[#040F5C] rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-[#333333] font-medium">Email *</label>
                    <Input 
                      type="email"
                      placeholder="oseu@email.ao"
                      className="w-full border-[#040F5C]/30 focus:border-[#040F5C] rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-[#333333] font-medium">Empresa (opcional)</label>
                    <Input 
                      placeholder="Nome da empresa"
                      className="w-full border-[#040F5C]/30 focus:border-[#040F5C] rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-[#333333] font-medium">Serviço de Interesse</label>
                    <select className="w-full px-4 py-3 border border-[#040F5C]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#040F5C] focus:border-[#040F5C]">
                      <option value="">Selecione um serviço</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-[#333333] font-medium">Mensagem *</label>
                    <Textarea 
                      placeholder="Descreva as suas necessidades ou dúvidas..."
                      className="w-full min-h-[120px] border-[#040F5C]/30 focus:border-[#040F5C] rounded-xl"
                    />
                  </div>

                  <div className="flex items-start space-x-3">
                    <input 
                      type="checkbox" 
                      id="privacy" 
                      className="mt-1 rounded"
                    />
                    <label htmlFor="privacy" className="text-sm text-[#666666]">
                      Concordo com a{' '}
                      <a href="#" className="text-[#E6611C] hover:underline">
                        política de privacidade
                      </a>{' '}
                      e autorizo o contacto por email ou telefone.
                    </label>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-[#E6611C] hover:bg-[#D5571B] text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Enviar Mensagem
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl mb-6 text-[#040F5C]">Informações de Contacto</h2>
                <p className="text-[#666666] leading-relaxed mb-8">
                  Estamos sempre disponíveis para esclarecer as suas dúvidas e apresentar as melhores 
                  soluções para o seu negócio. Entre em contacto através dos canais abaixo.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6 bg-white border border-[#040F5C]/20 hover:border-[#040F5C] shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-[#040F5C] rounded-xl flex items-center justify-center flex-shrink-0">
                          <info.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg mb-2 text-[#040F5C] font-semibold">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-[#333333] font-medium">{detail}</p>
                          ))}
                          <p className="text-sm text-[#666666] mt-2">{info.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card className="p-6 bg-white border border-[#040F5C]/20 shadow-lg rounded-xl">
                  <h3 className="text-lg mb-4 text-[#040F5C] font-semibold">Redes Sociais</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        className="w-12 h-12 bg-[#E6611C] hover:bg-[#040F5C] rounded-xl flex items-center justify-center text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        aria-label={social.name}
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                  <p className="text-sm text-[#666666] mt-3">
                    Siga-nos nas redes sociais para ficar actualizado
                  </p>
                </Card>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card className="p-6 bg-white border border-[#040F5C]/20 shadow-lg rounded-xl">
                  <h3 className="text-lg mb-4 text-[#040F5C] font-semibold">Como Chegar</h3>
                  <div className="w-full h-48 bg-[#F5F7FA] rounded-xl flex items-center justify-center">
                    <div className="text-center text-[#666666]">
                      <MapPin className="h-8 w-8 mx-auto mb-2 text-[#040F5C]" />
                      <p className="font-medium text-[#040F5C]">Mapa Interativo</p>
                      <p className="text-sm">Bairro Mártires do Kifangondo</p>
                      <p className="text-sm">Rua nº 8, próxima à Mesquita</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl mb-6 text-[#040F5C]">
              Por que Escolher a AC Proveitos?
            </h2>
            <p className="text-xl text-[#666666] max-w-3xl mx-auto">
              Somos mais que uma empresa de contabilidade. Somos parceiros estratégicos do seu sucesso.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center group"
              >
                <Card className="p-6 h-full bg-white border border-[#040F5C]/20 hover:border-[#040F5C] shadow-lg group-hover:shadow-xl transition-all duration-300 rounded-xl">
                  <div className="w-16 h-16 bg-[#040F5C] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <reason.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl mb-3 text-[#040F5C]">{reason.title}</h3>
                  <p className="text-[#666666] leading-relaxed">{reason.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#040F5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl mb-6">
              Pronto para Começar?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Não perca mais tempo com questões administrativas complexas. 
              Deixe-nos cuidar da contabilidade enquanto você foca no crescimento do seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#E6611C] hover:bg-[#D5571B] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => onPageChange('home')}
              >
                Marcar Reunião Gratuita
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-[#040F5C] px-8 py-4 rounded-xl transition-all duration-300"
                onClick={() => onPageChange('services')}
              >
                Ver Todos os Serviços
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}