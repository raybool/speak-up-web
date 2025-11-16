'use client';

import LeadForm from './LeadForm';
import styles from './FormSection.module.scss';

export default function FormSection() {
  return (
    <section id="form" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Записаться на пробный урок</h2>
        <p className={styles.subtitle}>
          Оставьте заявку, и мы подберём преподавателя и формат под ваш уровень и цели
        </p>
        <LeadForm />
      </div>
    </section>
  );
}

