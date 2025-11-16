'use client';

import styles from './TargetAudience.module.scss';

const cards = [
  {
    title: 'Начинающим с нуля',
    description: 'Поможем заложить крепкий фундамент и начать говорить с первых уроков',
    icon: '📚',
  },
  {
    title: 'Тем, кто застрял на одном уровне',
    description: 'Преодолеем языковой барьер и выведем на новый уровень',
    icon: '🚀',
  },
  {
    title: 'Для работы и собеседований',
    description: 'Подготовим к интервью и поможем уверенно общаться в деловой среде',
    icon: '💼',
  },
  {
    title: 'Для путешествий и переезда',
    description: 'Научим свободно общаться в любой стране и чувствовать себя уверенно',
    icon: '✈️',
  },
];

export default function TargetAudience() {
  return (
    <section id="target" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Кому подойдёт</h2>
        <p className={styles.subtitle}>
          Мы подберём программу обучения под ваши цели и уровень
        </p>
        <div className={styles.cards}>
          {cards.map((card, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{card.icon}</div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDescription}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

