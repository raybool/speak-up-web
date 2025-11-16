'use client';

import { useState } from 'react';
import styles from './Reviews.module.scss';

const reviews = [
  {
    name: 'Мария Козлова',
    level: 'B2',
    text: 'За 3 месяца занятий смогла пройти собеседование в международную компанию. Преподаватель помог преодолеть языковой барьер и уверенно говорить на английском.',
    rating: 5,
  },
  {
    name: 'Дмитрий Волков',
    level: 'A2 → B1',
    text: 'Начал с нуля, сейчас свободно общаюсь в путешествиях. Гибкий график и индивидуальный подход — именно то, что нужно для работающего человека.',
    rating: 5,
  },
  {
    name: 'Ольга Смирнова',
    level: 'C1',
    text: 'Готовилась к IELTS с Анной. Результат — 8.0! Отличная подготовка, структурированные занятия и постоянная поддержка. Рекомендую!',
    rating: 5,
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Отзывы студентов</h2>
        <p className={styles.subtitle}>
          Реальные истории успеха наших учеников
        </p>
        <div className={styles.reviewsWrapper}>
          <button className={styles.navButton} onClick={prevReview} aria-label="Предыдущий отзыв">
            ‹
          </button>
          <div className={styles.reviews}>
            {reviews.map((review, index) => (
              <div
                key={index}
                className={`${styles.review} ${index === currentIndex ? styles.active : ''}`}
              >
                <div className={styles.rating}>
                  {'★'.repeat(review.rating)}
                </div>
                <p className={styles.text}>"{review.text}"</p>
                <div className={styles.author}>
                  <strong>{review.name}</strong>
                  <span className={styles.level}>{review.level}</span>
                </div>
              </div>
            ))}
          </div>
          <button className={styles.navButton} onClick={nextReview} aria-label="Следующий отзыв">
            ›
          </button>
        </div>
        <div className={styles.dots}>
          {reviews.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Отзыв ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

