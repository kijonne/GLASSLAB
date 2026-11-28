import { Phone, MapPin, Clock, MapPinIcon } from 'lucide-react';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export function Contacts() {
  return (
    <Section id="contacts" padding="xl" bg="secondary">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Heading as="h2" size="3xl">
              Контакты
            </Heading>
            <p className="text-text-secondary mt-4 leading-relaxed">
              Приезжайте на осмотр или свяжитесь с нами удобным способом.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-text-primary">Телефон</p>
                  <a href="tel:+79999999999" className="text-accent hover:underline">
                    +7 999 999 99-99
                  </a>
                  <p className="text-text-secondary text-sm mt-1">Время работы: по записи</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-text-primary">Адрес студии</p>
                  <p className="text-text-secondary text-sm">
                    г. Нижний Новгород, улица — по запросу
                  </p>
                  <p className="text-text-secondary text-sm mt-1">Точный адрес уточняйте при записи</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-text-primary">Режим работы</p>
                  <p className="text-text-secondary text-sm">Пн–Пт: по договорённости</p>
                  <p className="text-text-secondary text-sm">Вс: выходной</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 rounded-xl border border-border bg-bg-secondary/50">
              <p className="font-bold text-text-primary mb-3">Социальные сети</p>
              <div className="flex gap-4">
                <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
                  VK
                </a>
                <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
                  Telegram
                </a>
                <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] rounded-2xl overflow-hidden border border-border shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary to-bg-primary flex items-center justify-center">
              <div className="text-center">
                <MapPinIcon className="w-16 h-16 text-text-secondary/50 mx-auto mb-4" />
                <p className="text-text-secondary text-sm">Карта проезда</p>
                <p className="text-text-secondary text-xs mt-1">
                  Добавьте карту с проверенным адресом студии
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
            Записаться на осмотр
          </Button>
        </div>
      </Container>
    </Section>
  );
}
