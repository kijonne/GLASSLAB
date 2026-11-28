import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

const faqs = [
  {
    id: '1',
    question: 'Какие услуги предоставляет GLASS//LAB?',
    answer:
      'Мы специализируемся на детейлинге автомобилей: полировка кузова, керамические и защитные покрытия, уход за интерьером. Точный перечень услуг уточняйте при записи.',
  },
  {
    id: '2',
    question: 'Сколько времени занимает детейлинг?',
    answer:
      'Время зависит от типа услуги и состояния автомобиля. Полировка может занять от одного дня, комплексный детейлинг — несколько дней. Точные сроки называются после осмотра.',
  },
  {
    id: '3',
    question: 'Как формируется стоимость?',
    answer:
      'Стоимость зависит от размера автомобиля, состояния лакокрасочного покрытия и выбранных услуг. Точная цена определяется после бесплатного осмотра.',
  },
  {
    id: '4',
    question: 'Нужно ли записываться заранее?',
    answer:
      'Да, мы работаем по записи. Это позволяет выделить достаточно времени на ваш автомобиль и подготовить необходимые материалы.',
  },
  {
    id: '5',
    question: 'Как подготовить автомобиль к процедуре?',
    answer:
      'Особой подготовки не требуется. Мы рекомендуем приехать на осмотр, чтобы мы могли оценить состояние кузова и обсудить объём работ.',
  },
  {
    id: '6',
    question: 'Как ухаживать за автомобилем после защитного покрытия?',
    answer:
      'Рекомендации по уходу даются индивидуально после каждой процедуры. В общем — избегать агрессивной химии в первые дни и регулярно мягко мыть автомобиль.',
  },
];

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section id="faq" padding="xl" bg="secondary">
      <Container>
        <div className="text-center mb-16">
          <Heading as="h2" size="3xl">
            Частые вопросы
          </Heading>
          <p className="text-text-secondary mt-8">
            Если не нашли ответ на свой вопрос — свяжитесь с нами.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: faqs.indexOf(faq) * 0.05 }}
                className="rounded-xl border border-border bg-bg-primary overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-bg-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-medium text-text-primary">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''} text-text-secondary`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border bg-bg-secondary/50"
                    >
                      <div className="px-6 pt-6 pb-6 flex flex-col justify-center items-start">
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 flex items-center justify-center gap-4 text-center">
          <Phone className="h-5 w-5 text-accent" />
          <a href="tel:+79999999999" className="font-bold text-text-primary hover:text-accent transition-colors">
            +7 999 999 99-99
          </a>
          <span className="text-text-secondary text-sm">— остались вопросы?</span>
        </div>
      </Container>
    </Section>
  );
}
