import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

const steps = [
  {
    number: 1,
    title: 'Заявка',
    description:
      'Оставьте заявку на сайте или позвоните нам. Мы уточним модель автомобиля и ваши пожелания.',
  },
  {
    number: 2,
    title: 'Осмотр автомобиля',
    description:
      'Приезжайте на осмотр. Мы оценим состояние лакокрасочного покрытия и определим объём работ.',
  },
  {
    number: 3,
    title: 'Согласование работ',
    description:
      'Подбираем технологии и материалы, согласовываем стоимость и сроки выполнения.',
  },
  {
    number: 4,
    title: 'Выполнение детейлинга',
    description:
      'Мастера приводят автомобиль в идеальное состояние с учётом всех нюансов.',
  },
  {
    number: 5,
    title: 'Передача автомобиля',
    description:
      'Вы получаете автомобиль с восстановленным блеском и рекомендациями по уходу.',
  },
];

export function Process() {
  return (
    <Section id="process" padding="xl" bg="primary">
      <Container>
        <div className="text-center mb-12">
          <Heading as="h2" size="3xl">
            Как мы работаем
          </Heading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="h-full flex flex-col items-center gap-4 text-center">
              <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center mx-auto font-bold text-lg shadow-[0_0_20px_rgba(255,90,31,0.4)]">
                {step.number}
              </div>
              <h3 className="font-bold text-text-primary">{step.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
