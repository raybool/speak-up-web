'use client';

import styles from './Automation.module.scss';

export default function Automation() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Автоматизация заявок</h2>
        <div className={styles.content}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Задача</h3>
            <p className={styles.cardText}>
              Автоматизировать обработку заявок на уроки и уведомления в Telegram.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Решение</h3>
            <p className={styles.cardText}>
              Интеграция формы с n8n: лиды автоматически попадают в Google Sheets и отправляются в Telegram администратору.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Результат</h3>
            <p className={styles.cardText}>
              Автоматизация обработки заявок, время ответа &lt; 2 мин.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

