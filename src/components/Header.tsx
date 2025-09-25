import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Header({ currentPage, onPageChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Início', value: 'home' },
    { label: 'Sobre Nós', value: 'about' },
    { label: 'Serviços', value: 'services' },
    { label: 'Notícias', value: 'news' },
    { label: 'Contacto', value: 'contact' }
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={() => onPageChange('home')}
          >
            <div className="w-12 h-12  rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg"><img src="/src/components/logo-removebg-preview.png" alt="" /></span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#040F5C]">AC Proveitos</span>
              <span className="text-xs text-[#666666] -mt-1">Prestação de Serviços</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <motion.button
                key={item.value}
                className={`px-5 py-2 transition-all duration-300 rounded-lg ${
                  currentPage === item.value
                    ? 'text-[#E6611C] bg-[#E6611C]/10'
                    : 'text-[#333333] hover:text-[#040F5C] hover:bg-[#040F5C]/5'
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange(item.value)}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <Button 
              className="bg-[#E6611C] hover:bg-[#D4571A] text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => onPageChange('contact')}
            >
              Fale Connosco
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  className={`block px-4 py-3 w-full text-left transition-all relative ${
                    currentPage === item.value
                      ? 'text-[#E6611C]'
                      : 'text-[#333333] hover:text-[#040F5C]'
                  }`}
                  onClick={() => {
                    onPageChange(item.value);
                    setIsMenuOpen(false);
                  }}
                >
                  {item.label}
                  {currentPage === item.value && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E6611C] rounded-r"></div>
                  )}
                </button>
              ))}
              <div className="pt-2">
                <Button 
                  className="bg-[#E6611C] hover:bg-[#D4571A] text-white w-full rounded-lg"
                  onClick={() => {
                    onPageChange('contact');
                    setIsMenuOpen(false);
                  }}
                >
                  Fale Connosco
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}