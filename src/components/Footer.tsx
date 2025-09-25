import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0056A6] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl mb-6">AC Proveitos</h3>
              <p className="text-gray-300 mb-6">
                A AC Proveitos – Prestação de Serviços (SU), Lda., sediada em Luanda, no Bairro Mártires do Kifangondo, 
                é registada sob o NIF 5001883763. Especialistas em soluções financeiras rigorosas e personalizadas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium mb-4">Contacto</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-[#F7931E]" />
                    <span className="text-sm text-white/80">975 057 060</span>
                  </div>
                    
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-[#F7931E]" />
                    <span className="text-sm text-white/80">a.cproveitos@gmail.com</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 text-[#F7931E] mt-0.5" />
                    <div className="text-sm text-white/80">
                      <div>Bairro Mártires do Kifangondo</div>
                      <div>Rua nº 8, próxima à Mesquita – Luanda</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium mb-4">Horário de Atendimento</h4>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-[#F7931E]" />
                  <div className="text-sm text-white/80">
                    <div>Segunda - Sexta: 8h às 17h</div>
                    <div>Sábado: 8h às 12h</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 rounded-xl p-6 backdrop-blur-sm"
          >
            <h3 className="text-xl mb-6">Fale Connosco</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input 
                  placeholder="Nome"
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                />
                <Input 
                  placeholder="Empresa"
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                />
              </div>
              <Input 
                placeholder="Email"
                type="email"
                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
              />
              <Input 
                placeholder="Telefone"
                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
              />
              <Textarea 
                placeholder="Descreva a sua necessidade..."
                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 min-h-[100px]"
              />
              <Button className="bg-[#F7931E] hover:bg-[#E6831A] text-white w-full rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                Enviar Mensagem
              </Button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/80 text-sm">
            © 2024 AC Proveitos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}