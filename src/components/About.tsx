import { motion } from 'framer-motion';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export function About() {
  return (
    <Section id="about" padding="xl" bg="secondary">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden border border-border shadow-xl"
            >
              <img
                src="/images/studio.png"
                alt="Студия GLASS//LAB"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <Heading as="h2" size="3xl">
                О студии GLASS//LAB
              </Heading>

              <div className="space-y-5">
                <div>
                  <p className="text-text-primary leading-relaxed">
                    GLASS//LAB основана в 2020 году командой профессионалов,
                    которые считают, что уход за автомобилем — это не сервис,
                    а Kunst. За годы работы мы восстановили более тысячи
                    автомобилей и помогли их владельцам вернуть блеск, который
                    казался утерянным навсегда.
                  </p>
                </div>
                <div>
                  <p className="text-text-primary leading-relaxed">
                    Наша команда — сертифицированные мастера детейлинга с
                    опытом от 5 лет. Каждый проходит внутреннюю стажировку и
                    работает только с проверенными материалами: керамическими
                    покрытиями, полиуретановой protective-плёнкой и
                    профессиональной химией.
                  </p>
                </div>
                <div>
                  <p className="text-text-primary leading-relaxed">
                    В студии установлено профессиональное оборудование:
                    полировальные станки с регулировкой оборотов, камеры
                    освещения для контроля качества и паровая мойка для
                    безопасной очистки интерьера. Мы не экономим на
                    инструментах, потому что результат зависит от деталей.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
