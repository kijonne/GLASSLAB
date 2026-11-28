import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, Calendar, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

const bookingSchema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  phone: z.string().min(10, 'Введите корректный номер телефона'),
  service: z.string().min(1, 'Выберите услугу'),
  date: z.string().min(1, 'Выберите дату'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Нужно согласие на обработку данных',
  }),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const services = [
  { value: 'polishing', label: 'Полировка кузова' },
  { value: 'ceramics', label: 'Керамическое покрытие' },
  { value: 'protection', label: 'Защитные покрытия (ППФ)' },
  { value: 'interior', label: 'Уход за интерьером' },
  { value: 'detailing', label: 'Комплексный детейлинг' },
  { value: 'headlight', label: 'Полировка фар и оптики' },
];

export function BookingForm() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (_data: BookingFormData) => {
    setSubmitStatus('submitting');
    try {
      // Здесь должна быть интеграция с бэкендом (Telegram, email, API)
      // Интеграция не реализована — форма не притворяется рабочей
      await new Promise((resolve) => setTimeout(resolve, 1000));
      throw new Error('Интеграция с бэкендом не настроена');
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <Section id="booking" padding="xl" bg="primary">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <Mail className="h-4 w-4" />
              Запись на осмотр
            </div>
            <h2 className="text-4xl font-bold italic text-text-primary mb-6">
              Оставьте заявку
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8 max-w-lg">
              Мы перезвоним в течение 15 минут, уточним детали и
              запишем вас на удобное время. Точная стоимость определяется
              после осмотра автомобиля.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-bg-primary">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-text-primary">Позвонить нам</p>
                  <a href="tel:+79999999999" className="text-accent hover:underline">
                    +7 999 999 99-99
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-bg-primary">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-text-primary">Записаться онлайн</p>
                  <p className="text-text-secondary text-sm">Форма ниже — сообщение перейдёт к администратору после настройки интеграции</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-text-primary">
                Имя
              </label>
              <input
                {...register('name')}
                type="text"
                placeholder="Иван Иванов"
                className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              />
              {errors.name && (
                <p className="text-sm text-red-400">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-text-primary">
                Номер телефона
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  {...register('phone')}
                  type="tel"
                  placeholder="+7 999 999 99-99"
                  className="w-full px-4 py-3 pl-10 rounded-lg bg-bg-primary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
                />
              </div>
              {errors.phone && (
                <p className="text-sm text-red-400">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-text-primary">
                Интересующая услуга
              </label>
              <select
                {...register('service')}
                className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
              >
                <option value="" disabled>
                  Выберите услугу
                </option>
                {services.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="text-sm text-red-400">{errors.service.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-text-primary">
                Желаемая дата
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  {...register('date')}
                  type="date"
                  className="w-full px-4 py-3 pl-10 rounded-lg bg-bg-primary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
                />
              </div>
              {errors.date && (
                <p className="text-sm text-red-400">{errors.date.message}</p>
              )}
            </div>

            <div className="flex items-start gap-3">
              <input
                {...register('consent')}
                type="checkbox"
                className="w-4 h-4 rounded border-border text-accent focus:ring-accent bg-bg-primary"
              />
              <label className="text-sm text-text-secondary leading-relaxed">
                Я согласен на{' '}
                <span className="text-accent">обработку персональных данных</span>{' '}
                и{' '}
                <a href="#" className="text-accent hover:underline">
                  условия политики конфиденциальности
                </a>
              </label>
              {errors.consent && (
                <p className="text-sm text-red-400 ml-3">{errors.consent.message}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isSubmitting || submitStatus === 'submitting'}
            >
              {isSubmitting || submitStatus === 'submitting' ? 'Отправка...' : 'Отправить заявку'}
            </Button>

            {submitStatus === 'error' && (
              <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/10">
                <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
                <p className="text-sm text-red-400">
                  Интеграция с бэкендом не настроена. Форма готова к
                  подключению к Telegram, email или API. Обратитесь к
                  разработчику для настройки отправки.
                </p>
              </div>
            )}

            {submitStatus === 'success' && (
              <div className="p-4 rounded-lg border border-green-500/30 bg-green-500/10">
                <p className="text-sm text-green-400">
                  Заявка отправлена. Мы свяжемся с вами в ближайшее время.
                </p>
              </div>
            )}
          </form>
        </div>
      </Container>
    </Section>
  );
}
