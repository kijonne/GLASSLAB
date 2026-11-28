import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

const navLinks = [
  { name: 'ГЛАВНАЯ', href: '#hero' },
  { name: 'УСЛУГИ', href: '#services' },
  { name: 'О СТУДИИ', href: '#about' },
  { name: 'ПОРТФОЛИО', href: '#portfolio' },
  { name: 'КОНТАКТЫ', href: '#contacts' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-sm"
        data-scrolled={false}
      >
        <Container className="h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="flex items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
          >
            <span className="text-xl font-bold text-white tracking-tighter uppercase">
              GLASS<span className="text-accent">//</span>LAB
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/80 text-sm uppercase tracking-wider hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-offset-2"
                onClick={() => scrollToSection(link.href.slice(1))}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              className="px-4 py-2 text-uppercase tracking-wider text-xs font-bold"
              onClick={() => scrollToSection('booking')}
            >
              ЗАПИСАТЬСЯ <ArrowRight className="ml-1.5 h-3 w-3" />
            </Button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-sm z-40"
          >
            <Container className="py-6 px-4 sm:px-6 lg:px-8">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-white text-lg font-medium block py-3 hover:text-accent transition-colors"
                    onClick={() => {
                      setIsOpen(false);
                      scrollToSection(link.href.slice(1));
                    }}
                  >
                    {link.name}
                  </a>
                ))}
                <Button
                  variant="primary"
                  className="w-full text-uppercase tracking-wider text-xs font-bold"
                  onClick={() => {
                    setIsOpen(false);
                    scrollToSection('booking');
                  }}
                >
                  ЗАПИСАТЬСЯ <ArrowRight className="ml-1.5 h-3 w-3" />
                </Button>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="md:hidden text-white hover:text-accent transition-colors z-50"
        aria-label="Открыть меню"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
    </>
  );
}
