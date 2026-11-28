import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Иван П.',
    car: 'Mercedes-Benz S-Class 2023',
    rating: 5,
    text: 'Сдавал Mercedes-Benz на керамику. Машина блестит как новая, вода просто сбегает с кузова. Обслуживание на высоте, рекомендую.',
  },
  {
    name: 'Ольга К.',
    car: 'Porsche 911 Carrera 2022',
    rating: 5,
    text: 'Полировка и защита ППФ на Porsche. Осталась в полном восторге — цвет насыщенный, царапин нет, машина выглядит достойно.',
  },
  {
    name: 'Дмитрий В.',
    car: 'Bentley Continental GT 2024',
    rating: 5,
    text: 'Профессиональный подход к премиальному автомобилю. Bentley теперь выглядит безупречно, интерьер свежий. Спасибо за качество.',
  },
];

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1 text-accent">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className="w-5 h-5"
        fill={i <= rating ? 'currentColor' : 'none'}
        stroke={i <= rating ? 'none' : 'currentColor'}
      />
    ))}
  </div>
);

export function Reviews() {
  return (
    <Section id="reviews" padding="xl" bg="primary">
      <Container>
        <div className="text-center mb-16">
          <Heading as="h2" size="3xl">
            Отзывы клиентов
          </Heading>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="p-8 rounded-xl border border-border bg-bg-primary h-full flex flex-col"
            >
              <Stars rating={review.rating} />
              <div className="flex-1">
                <p className="text-text-primary leading-relaxed mt-4 mb-6">
                  {review.text}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-auto">
                <span className="font-bold text-text-primary">{review.name}</span>
                <span className="text-text-secondary text-sm">
                  • {review.car}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
