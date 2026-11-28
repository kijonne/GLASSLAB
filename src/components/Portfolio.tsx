import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

type Category = 'all' | 'polishing' | 'ceramics' | 'protection' | 'detailing' | 'interior';

const categories: Array<{ id: Category; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'polishing', label: 'Полировка' },
  { id: 'ceramics', label: 'Керамика' },
  { id: 'protection', label: 'Защитные покрытия' },
  { id: 'detailing', label: 'Детейлинг' },
  { id: 'interior', label: 'Интерьер' },
];

const portfolioItems = [
  { id: '1', title: 'Полировка седан', category: 'polishing' as Category, image: 'polishing-a-sedan.jpg' },
  { id: '2', title: 'Керамика внедорожника', category: 'ceramics' as Category, image: 'SUV-ceramic-coating.jpg' },
  { id: '3', title: 'Защита кузова ППФ', category: 'protection' as Category, image: 'PPF-body-protection.jpg' },
  { id: '4', title: 'Полный детейлинг', category: 'detailing' as Category, image: 'Full-detailing.jpg' },
  { id: '5', title: 'Химчистка интерьера', category: 'interior' as Category, image: 'Interior-dry-cleaning.jpg' },
  { id: '6', title: 'Полировка купе', category: 'polishing' as Category, image: 'coupe-polishing.jpg' },
  { id: '7', title: 'Керамика хэтчбека', category: 'ceramics' as Category, image: 'hatchback.jpg' },
  { id: '8', title: 'Защита фар и оптики', category: 'protection' as Category, image: 'Headlight.jpg' },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const openLightbox = useCallback((item: typeof portfolioItems[number]) => {
    const index = filteredItems.indexOf(item);
    if (index === -1) return;
    setCurrentIndex(index);
    setLightboxOpen(true);
  }, [filteredItems]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox, goToNext, goToPrev]);

  return (
    <Section id="portfolio" padding="xl" bg="secondary">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 items-center mb-10">
          <div>
            <Heading as="h2" size="3xl">
              Портфолио работ
            </Heading>
          </div>
          <div className="relative flex gap-2 overflow-x-auto pb-4 no-scrollbar shadow-[20px_0_20px_-10px_rgba(255,255,255,0.06)]">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </Button>
            ))}
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
          </div>
          <p className="text-text-secondary text-[10px] uppercase tracking-wider mt-1 sm:hidden">Пролистайте для просмотра всех категорий</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              className="group relative rounded-xl overflow-hidden border border-border bg-bg-elevated cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={`/images/${item.image}`}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-accent transition-colors">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-text-primary">{item.title}</h3>
                <span className="text-text-secondary text-xs uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
          {filteredItems.length === 0 && (
            <div className="col-span-3 flex flex-col items-center justify-center py-20 text-center">
              <p className="text-text-secondary">Работы в этой категории ещё не добавлены</p>
            </div>
          )}
        </div>

        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-0 flex flex-col items-center justify-center p-4"
              >
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white hover:bg-accent-hover transition-colors"
                  aria-label="Закрыть"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative w-full max-w-[800px] h-[60vh] flex items-center justify-center">
                  <button
                    onClick={goToPrev}
                    className="absolute left-0 h-full w-20 flex items-center justify-center z-20 hover:bg-accent/30 transition-colors"
                    aria-label="Предыдущее изображение"
                  >
                    <ArrowLeft className="h-10 w-10 text-text-primary hover:text-accent transition-all" />
                  </button>

                  <div className="relative w-full h-full rounded-xl border border-accent/30 overflow-hidden bg-bg-elevated flex items-center justify-center z-0">
                    <img
                      src={`/images/${filteredItems[currentIndex]?.image}`}
                      alt={filteredItems[currentIndex]?.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <button
                    onClick={goToNext}
                    className="absolute right-0 h-full w-20 flex items-center justify-center z-20 hover:bg-accent/30 transition-colors"
                    aria-label="Следующее изображение"
                  >
                    <ArrowRight className="h-10 w-10 text-text-primary hover:text-accent transition-all" />
                  </button>
                </div>

                <div className="mt-6 flex items-center justify-between w-full max-w-[800px] px-4">
                  <h3 className="font-bold text-text-primary">{filteredItems[currentIndex]?.title}</h3>
                  <span className="text-text-secondary text-sm">
                    {currentIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </Section>
  );
}
