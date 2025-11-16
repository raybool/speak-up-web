'use client';

import styles from './Hero.module.scss';

export default function Hero() {
  const scrollToForm = () => {
    const element = document.getElementById('form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.text}>
            <h1 className={styles.title}>
              SpeakUp! — онлайн-школа английского с живыми уроками
            </h1>
            <p className={styles.subtitle}>
              Запишитесь на бесплатный пробный урок и получите персональный план обучения
            </p>
            <button className={styles.ctaButton} onClick={scrollToForm}>
              Записаться на пробный урок
            </button>
          </div>
          <div className={styles.image}>
            <div className={styles.placeholder}>
              <svg
                width="400"
                height="400"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="400" height="400" rx="20" fill="#E8F4FD" />
                <path
                  d="M200 120C200 120 160 160 160 200C160 240 200 280 200 280M200 280C200 280 240 240 240 200C240 160 200 120 200 120"
                  stroke="#4A90E2"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <circle cx="200" cy="200" r="60" fill="#4A90E2" opacity="0.2" />
                <text
                  x="200"
                  y="320"
                  textAnchor="middle"
                  fill="#4A90E2"
                  fontSize="24"
                  fontWeight="600"
                >
                  SpeakUp!
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

