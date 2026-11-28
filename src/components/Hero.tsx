import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Droplet, Shield, Image, Layout } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
  </svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-black"
    >
      {/* Background image — Porsche remains the main visual element */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/images/fon.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Left gradient overlay — darkens left side behind text, fades to transparent right */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/50 to-transparent" />

      {/* Main content — left side */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-20 Container flex flex-col items-start min-h-[100svh] px-4 sm:px-6 lg:px-8"
      >
        {/* Heading, description and buttons — aligned to stats bottom */}
        <div className="flex-1 h-[100svh] flex flex-col items-start pt-40 sm:pt-56">
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-[2.75rem] sm:text-[4.5rem] md:text-[5.4rem] lg:text-[6.3rem] font-bold uppercase leading-[0.8] text-white mb-4 mt-[-17px] tracking-[1px] max-w-[1200px] text-left drop-shadow-[4px_4px_32px_rgba(0,0,0,0.95)] font-display"
          >
            ВИДИМАЯ
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[2.75rem] sm:text-[4.5rem] md:text-[5.4rem] lg:text-[6.3rem] font-bold uppercase leading-[0.8] text-accent mt-0 mb-[26px] sm:mb-[34px] tracking-normal max-w-[1200px] text-left drop-shadow-[4px_4px_32px_rgba(0,0,0,0.95)] font-display"
          >
            РАЗНИЦА
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white text-lg sm:text-xl leading-relaxed text-left max-w-[1200px] mb-[26px] sm:mb-[34px] drop-shadow-[4px_4px_32px_rgba(0,0,0,0.95)]"
          >
            Всё для безупречного внешнего вида<br />
            и надёжной защиты вашего автомобиля.
          </motion.p>

          {/* CTA buttons — directly below description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start"
          >
            <Button
              variant="primary"
              size="lg"
              className="px-9 py-3 sm:px-11 sm:py-3.5 text-uppercase tracking-wider text-sm font-bold bg-accent border border-transparent hover:bg-accent-hover hover:border-white hover:text-white active:scale-95 transition-all duration-200"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              ЗАПИСАТЬСЯ <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-9 py-3 sm:px-11 sm:py-3.5 text-uppercase tracking-wider text-sm font-bold bg-black/70 border-white/30 hover:bg-black/80 hover:border-accent hover:text-accent"
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            >
              НАШИ РАБОТЫ <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Quick services — bottom of section, slightly lifted */}
          <div className="mt-auto mb-20 w-full flex justify-center px-8">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl px-10 py-5 max-w-[1400px] flex flex-col sm:flex-row sm:flex-wrap items-center gap-6 sm:gap-8 justify-center">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-white" />
                <span className="text-white/80 text-sm sm:text-base uppercase tracking-wider">Полировка</span>
              </div>
              <div className="w-px h-7 bg-white/20 mx-8" />
              <div className="flex items-center gap-3">
                <Droplet className="w-5 h-5 text-white" />
                <span className="text-white/80 text-sm sm:text-base uppercase tracking-wider ">Керамика</span>
              </div>
              <div className="w-px h-7 bg-white/20 mx-8" />
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-white" />
                <span className="text-white/80 text-sm sm:text-base uppercase tracking-wider ">Плёнки</span>
              </div>
              <div className="w-px h-7 bg-white/20 mx-8" />
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-white" />
                <span className="text-white/80 text-sm sm:text-base uppercase tracking-wider ">Реставрация фар</span>
              </div>
              <div className="w-px h-7 bg-white/20 mx-8" />
              <div className="flex items-center gap-3">
                <Layout className="w-5 h-5 text-white" />
                <span className="text-white/80 text-sm sm:text-base uppercase tracking-wider ">Детейлинг</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
