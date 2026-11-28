import { motion } from 'framer-motion';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

const advantages = [
  {
    id: 'approach',
    number: '1.',
    title: 'Профессиональный подход',
    description:
      'Каждый автомобиль проходит детальный осмотр перед началом работ. Мы подбираем технологии и материалы под конкретное состояние лакокрасочного покрытия.',
  },
  {
    id: 'details',
    number: '2.',
    title: 'Внимание к деталям',
    description:
      'Обрабатываем сложнодоступные зоны, прорабатываем каждый элемент кузова. Качество проверяется на каждом этапе — от мойки до финальной полировки.',
  },
  {
    id: 'materials',
    number: '3.',
    title: 'Качественные материалы',
    description:
      'Используем профессиональные полироли, керамические и защитные покрытия от проверенных производителей. Без дешёвых аналогов и компромиссов.',
  },
  {
    id: 'individual',
    number: '4.',
    title: 'Индивидуальная работа',
    description:
      'Никаких потоковых решений. Каждый автомобиль получает отдельное время и внимание мастера. Учитываем ваши пожелания и особенности авто.',
  },
];

export function Advantages() {
  return (
    <Section id="advantages" padding="xl" bg="primary">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center">
          <div className="lg:w-1/3">
            <Heading as="h2" size="3xl">
              Почему выбирают GLASS//LAB
            </Heading>
            <p className="text-text-secondary mt-6 leading-relaxed">
              Мы не обещаем невозможного. Мы честно оцениваем состояние
              автомобиля и предлагаем решения, которые действительно работают.
            </p>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {advantages.map((item, index) => (
              <motion.div
                key={item.id || item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 rounded-xl border border-border bg-bg-secondary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-[14px] font-bold leading-none text-white flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-1">{item.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
