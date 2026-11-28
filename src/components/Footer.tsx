import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary pt-16 pb-16">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center mb-16">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-text-primary tracking-tighter">
              GLASS<span className="text-accent">//</span>LAB
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-bold text-text-primary">Телефон</p>
            <a href="tel:+79999999999" className="text-text-secondary text-sm hover:text-accent transition-colors">
              +7 999 999 99-99
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-bold text-text-primary">Адрес</p>
            <p className="text-text-secondary text-sm">
              г. Нижний Новгород<br />
              Адрес уточняйте при записи
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-bold text-text-primary">Режим работы</p>
            <p className="text-text-secondary text-sm">
              Пн–Пт: по договорённости<br />
              Вс: выходной
            </p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-text-secondary hover:text-accent transition-colors">
              VK
            </a>
            <a href="#" className="text-text-secondary hover:text-accent transition-colors">
              Telegram
            </a>
            <a href="#" className="text-text-secondary hover:text-accent transition-colors">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-border pt-10 flex flex-col md:flex-row justify-between items-start gap-4 text-xs text-text-secondary/60">
          <p className="max-w-md">
            Это прототип лендинга, а не реальный сайт.
          </p>
          <p className="text-right md:text-right">© 2026 GLASS//LAB. Все права защищены.</p>
        </div>
      </Container>
    </footer>
  );
}
