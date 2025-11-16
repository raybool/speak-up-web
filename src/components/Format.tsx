'use client';

import styles from './Format.module.scss';

const features = [
  {
    title: 'Индивидуальные занятия онлайн',
    description: 'Персональный подход и внимание к вашим потребностям',
    icon: '👤',
  },
  {
    title: 'Гибкий график',
    description: 'Занимайтесь в удобное время, подстраиваемся под ваш ритм жизни',
    icon: '📅',
  },
  {
    title: 'Домашние задания и проверка',
    description: 'Регулярная практика и обратная связь для быстрого прогресса',
    icon: '📝',
  },
  {
    title: 'Поддержка в Telegram',
    description: 'Всегда на связи для ответов на вопросы и помощи',
    icon: '💬',
  },
];

export default function Format() {
  return (
    <section id="format" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Формат обучения</h2>
        <p className={styles.subtitle}>
          Удобно, эффективно и с полной поддержкой на каждом этапе
        </p>
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.feature}>
              <div className={styles.icon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

