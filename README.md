# GLASS//LAB

Премиальная студия детейлинга автомобилей в Нижнем Новгороде. Полировка кузова, керамическое покрытие, защитные плёнки (ППФ), реставрация фар и оптики, уход за интерьером. Возвращаем автомобилю идеальный вид.

## Стек

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — анимации
- [Lucide React](https://lucide.dev/) — иконки
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) — формы и валидация
- [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) — управление классами

## Структура проекта

```
src/
  components/
    ui/             # базовые UI-компоненты (Button, Container, Section, Heading)
    About.tsx       # раздел «О студии»
    Advantages.tsx  # преимущества студии
    BeforeAfter.tsx # слайдер «До и после»
    BookingForm.tsx # форма бронирования осмотра
    Contacts.tsx    # контакты и режим работы
    FAQ.tsx         # часто задаваемые вопросы
    Footer.tsx      # подвал сайта
    Header.tsx      # шапка с навигацией
    Hero.tsx        # главный экран
    Portfolio.tsx   # портфолио работ с фильтрами и лайтбоксом
    Process.tsx     # этапы работы
    Reviews.tsx     # отзывы клиентов
    Services.tsx    # услуги с аккордеонами
  lib/
    utils.ts        # вспомогательные функции (cn и т.п.)
  types/            # TypeScript типы
  assets/           # статические ресурсы
  App.tsx
  index.css
  main.tsx
```

## Запуск локально

Установите зависимости:

```bash
npm install
```

Запустите сервер разработки:

```bash
npm run dev
```

Сборка для продакшена:

```bash
npm run build
```

Предпросмотр собранной версии:

```bash
npm run preview
```

Проверка линтером:

```bash
npm run lint
```

## Скрипты

| Скрипт | Описание |
|--------|----------|
| `npm run dev` | Запуск dev-сервера |
| `npm run build` | Сборка проекта (TypeScript + Vite) |
| `npm run preview` | Локальный предпросмотр сборки |
| `npm run lint` | Проверка кода Oxlint |

## Контакты

- Телефон: +7 999 999 99-99
- Режим работы: Пн–Пт по договорённости

## Лицензия

MIT