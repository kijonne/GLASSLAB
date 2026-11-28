import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, Droplet, Layout, ShieldCheck } from 'lucide-react';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const services = [
  {
    id: 'polishing',
    name: 'Полировка кузова',
    icon: Sparkles,
    description: 'Удаление микроцарапин, потертостей и окисления лакокрасочного покрытия с восстановлением глубины цвета.',
    price: 'от 15 000 ₽',
    details: [
      'Обработка всего кузова или отдельных панелей',
      'Удаление сколов и царапин до слоя грунта',
      'Восстановление блеска и глубины цвета',
      'Финальная защитная обработка',
    ],
  },
  {
    id: 'ceramics',
    name: 'Керамическое покрытие',
    icon: Droplet,
    description: 'Нанесение керамического состава для длительной защиты кузова от внешних воздействий и упрощения ухода.',
    price: 'от 45 000 ₽',
    details: [
      'Создание гидрофобного эффекта',
      'Защита от УФ-излучения и химии',
      'Срок службы от 1 до 5 лет (по запросу)',
      'Упрощение мойки автомобиля',
    ],
  },
  {
    id: 'protection',
    name: 'Защитные покрытия',
    icon: ShieldCheck,
    description: 'Полиуретановая или виниловая защита уязвимых зон кузова от сколов, царапин и дорожного мусора.',
    price: 'от 30 000 ₽',
    details: [
      'Защита капота, крыла, бампера и зеркал',
      'Прозрачное или матирующее покрытие',
      'Самовосстановление при нагреве (для ППФ)',
      'Сохранение оригинального цвета',
    ],
  },
  {
    id: 'interior',
    name: 'Уход за интерьером',
    icon: Layout,
    description: 'Профессиональная чистка салона, уход за кожей, тканью, пластиком и увеличение срока службы материалов.',
    price: 'от 12 000 ₽',
    details: [
      'Химчистка сидений и потолка',
      'Уход за кожей и алькантарой',
      'Обработка пластиковых элементов',
    ],
  },
];

export function Services() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section id="services" padding="xl" bg="secondary">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center">
          <div className="lg:w-1/3">
            <Heading as="h2" size="3xl">
              Наши услуги
            </Heading>
            <p className="text-text-secondary mt-6 leading-relaxed">
              Полный комплекс детейлинг-услуг для восстановления и защиты
              вашего автомобиля. Точная стоимость определяется после осмотра.
            </p>
          </div>

          <div className="lg:w-2/3 space-y-4">
            {services.map((service) => {
              const isOpen = openId === service.id;
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: services.indexOf(service) * 0.05 }}
                  className="group rounded-xl border border-border bg-bg-primary overflow-hidden"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    className="w-full flex items-center gap-4 px-6 py-5 text-left cursor-pointer hover:bg-bg-elevated hover:shadow-[0_4_12px_rgba(0,0,0,0.15)] transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-offset-2"
                    aria-expanded={isOpen}
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-text-primary">{service.name}</h3>
                      <p className="text-text-secondary text-sm">{service.description}</p>
                    </div>
                    <span className="font-bold text-accent">{service.price}</span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
                        <div className="px-6 pt-6 pb-6 flex flex-col md:flex-row gap-6 items-start">
                          <div className="flex-1 min-w-0 space-y-3">
                            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider block mb-3">
                              Детали услуги
                            </span>
                            <ul className="flex flex-col gap-2 text-text-secondary text-sm">
                              {service.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-2 text-text-secondary text-sm max-w-md">
                                  <span className="text-accent">▸</span>
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex-shrink-0 self-start md:self-center w-full md:w-auto">
                            <Button
                              variant="outline"
                              className="w-full md:w-auto"
                              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                              Записаться на услугу
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
