import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Download, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceTitle: string;
  resourceDescription?: string;
}

export function DownloadModal({ isOpen, onClose, resourceTitle, resourceDescription }: DownloadModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    setIsLoading(true);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitted(true);
    setIsLoading(false);
    
    // Resetar após 3 segundos
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
      setName('');
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl">
          <CardContent className="p-0">
            {!isSubmitted ? (
              <>
                {/* Header */}
                <div className="bg-gradient-to-r from-[#040F5C] to-[#E6611C] text-white p-6 rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Download className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Material Gratuito</h3>
                        <p className="text-sm opacity-90">Acesso imediato</p>
                      </div>
                    </div>
                    <button
                      onClick={onClose}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="text-lg text-[#040F5C] mb-2">{resourceTitle}</h4>
                    {resourceDescription && (
                      <p className="text-[#666666] text-sm">{resourceDescription}</p>
                    )}
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        type="text"
                        placeholder="Seu nome completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border-[#040F5C]/20 focus:border-[#040F5C]"
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Seu melhor e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border-[#040F5C]/20 focus:border-[#040F5C]"
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit"
                      className="w-full bg-[#E6611C] hover:bg-[#D4571A] text-white py-3 rounded-lg"
                      disabled={!email || !name || isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processando...</span>
                        </div>
                      ) : (
                        <>
                          <Download className="h-4 w-4 mr-2" />
                          Baixar Agora
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="text-xs text-[#666666] text-center mt-4">
                    Não compartilhamos seus dados. Política de privacidade protegida.
                  </p>
                </div>
              </>
            ) : (
              /* Success State */
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl text-[#040F5C] mb-2">Download Iniciado!</h3>
                <p className="text-[#666666] mb-4">
                  Enviamos o link de download para seu e-mail. Verifique também sua caixa de spam.
                </p>
                <p className="text-sm text-[#666666]">
                  Esta janela fechará automaticamente...
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}