import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeroCarousel } from './HeroCarousel';
import { Calendar, Clock, ArrowRight, TrendingUp, Globe, FileText, Target } from 'lucide-react';

interface NewsPageProps {
  onPageChange: (page: string) => void;
}

export function NewsPage({ onPageChange }: NewsPageProps) {
  const carouselSlides = [
    {
      id: 1,
      title: "Mantenha-se atualizado com as últimas novidades em contabilidade",
      description: "Insights e análises sobre legislação fiscal, tendências do mercado e melhores práticas contábeis",
      image: "",
      gradient: "from-[#040F5C] to-[#4A90E2]"
    },
    {
      id: 2,
      title: "Transforme informação em vantagem competitiva",
      description: "Conteúdo especializado para tomada de decisões inteligentes no seu negócio",
      image: "",
      gradient: "from-[#E6611C] to-[#F7931E]"
    },
    {
      id: 3,
      title: "Acompanhe as mudanças no cenário fiscal angolano",
      description: "Análises exclusivas sobre regulamentações e oportunidades de negócio",
      image: "",
      gradient: "from-[#040F5C] via-[#4A90E2] to-[#E6611C]"
    }
  ];

  const featuredNews = {
    id: 1,
    title: "Nova Legislação Fiscal em Angola: O que sua Empresa Precisa Saber",
    excerpt: "As recentes mudanças na legislação fiscal angolana trazem novas oportunidades e desafios para as empresas. Entenda como se adequar e aproveitar os benefícios.",
    image: "https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwZmluYW5jZSUyMG5ld3MlMjBhcnRpY2xlc3xlbnwxfHx8fDE3NTg3ODgyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Legislação Fiscal",
    date: "15 Janeiro 2025",
    readTime: "8 min"
  };

  const newsArticles = [
    {
      id: 2,
      title: "Tendências Contábeis Internacionais para 2025",
      excerpt: "Descubra as principais tendências globais em contabilidade que impactarão as empresas angolanas.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500",
      category: "Tendências",
      date: "12 Janeiro 2025",
      readTime: "6 min"
    },
    {
      id: 3,
      title: "Digitalização da Contabilidade: Benefícios e Implementação",
      excerpt: "Como a transformação digital está revolucionando os processos contábeis nas empresas modernas.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
      category: "Tecnologia",
      date: "10 Janeiro 2025",
      readTime: "5 min"
    },
    {
      id: 4,
      title: "Planejamento Tributário: Estratégias para Reduzir Custos",
      excerpt: "Estratégias eficazes de planejamento tributário que podem reduzir significativamente os custos fiscais.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500",
      category: "Planejamento",
      date: "8 Janeiro 2025",
      readTime: "7 min"
    },
    {
      id: 5,
      title: "Auditoria Interna: Fortalecendo a Governança Corporativa",
      excerpt: "A importância da auditoria interna no fortalecimento da governança e transparência empresarial.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
      category: "Auditoria",
      date: "5 Janeiro 2025",
      readTime: "6 min"
    },
    {
      id: 6,
      title: "Gestão de Fluxo de Caixa em Tempos de Incerteza",
      excerpt: "Estratégias práticas para manter um fluxo de caixa saudável em cenários econômicos desafiadores.",
      image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=500",
      category: "Gestão Financeira",
      date: "3 Janeiro 2025",
      readTime: "8 min"
    },
    {
      id: 7,
      title: "Compliance Fiscal: Evitando Multas e Penalidades",
      excerpt: "Guia completo para manter sua empresa em conformidade com as obrigações fiscais.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500",
      category: "Compliance",
      date: "1 Janeiro 2025",
      readTime: "9 min"
    }
  ];

  const categories = [
    { name: "Todas", icon: Globe, count: 15 },
    { name: "Legislação Fiscal", icon: FileText, count: 5 },
    { name: "Tendências", icon: TrendingUp, count: 3 },
    { name: "Tecnologia", icon: Target, count: 4 },
    { name: "Planejamento", icon: Target, count: 3 }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero Carousel */}
      <HeroCarousel 
        slides={carouselSlides}
        onCtaClick={onPageChange}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="p-6 bg-white border-0 shadow-lg rounded-xl">
              <h3 className="text-xl mb-4 text-[#040F5C]">Categorias</h3>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <motion.button
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="w-full flex items-center justify-between p-3 hover:bg-[#F5F7FA] rounded-lg transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <category.icon className="w-5 h-5 text-[#040F5C] group-hover:text-[#E6611C] transition-colors" />
                      <span className="text-[#333333]">{category.name}</span>
                    </div>
                    <Badge variant="secondary" className="bg-[#040F5C]/10 text-[#040F5C] hover:bg-[#040F5C]/20">
                      {category.count}
                    </Badge>
                  </motion.button>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-[#0056A6] to-[#4A90E2] text-white border-0 shadow-lg rounded-xl">
              <h3 className="text-xl mb-4">Newsletter</h3>
              <p className="text-sm opacity-90 mb-4">
                Receba as últimas notícias e insights diretamente no seu e-mail.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#F7931E]"
                />
                <button className="w-full bg-[#F7931E] hover:bg-[#E6831A] text-white px-4 py-2 rounded-lg transition-colors">
                  Subscrever
                </button>
              </div>
            </Card>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Featured Article */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="overflow-hidden bg-white border-0 shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={featuredNews.image}
                      alt={featuredNews.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-[#F7931E] text-white hover:bg-[#E6831A]">
                        Destaque
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-4 mb-4">
                        <Badge variant="secondary" className="bg-[#4A90E2]/10 text-[#4A90E2]">
                          {featuredNews.category}
                        </Badge>
                        <div className="flex items-center text-[#666666] text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {featuredNews.date}
                        </div>
                        <div className="flex items-center text-[#666666] text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {featuredNews.readTime}
                        </div>
                      </div>
                      <h2 className="text-xl lg:text-2xl mb-4 text-[#0056A6] leading-tight">
                        {featuredNews.title}
                      </h2>
                      <p className="text-[#666666] leading-relaxed mb-6">
                        {featuredNews.excerpt}
                      </p>
                    </div>
                    <button className="flex items-center text-[#F7931E] hover:text-[#E6831A] transition-colors group">
                      Ler artigo completo
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </CardContent>
                </div>
              </Card>
            </motion.div>

            {/* Articles Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {newsArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="h-full overflow-hidden bg-white border-0 shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
                    <div className="relative h-48">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-[#4A90E2]/10 text-[#4A90E2] backdrop-blur-sm">
                          {article.category}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center text-[#666666] text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {article.date}
                        </div>
                        <div className="flex items-center text-[#666666] text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {article.readTime}
                        </div>
                      </div>
                      <h3 className="text-lg mb-3 text-[#0056A6] group-hover:text-[#F7931E] transition-colors leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-[#666666] text-sm leading-relaxed mb-4">
                        {article.excerpt}
                      </p>
                      <button className="flex items-center text-[#F7931E] hover:text-[#E6831A] transition-colors group-hover:translate-x-1 transition-transform text-sm">
                        Ler mais
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center pt-8"
            >
              <button className="bg-[#F7931E] hover:bg-[#E6831A] text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                Carregar mais artigos
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}