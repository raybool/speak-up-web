'use client';

import styles from './Pricing.module.scss';

const plans = [
  {
    name: 'Старт',
    price: 'от 1 500 ₽',
    period: 'за занятие',
    features: [
      '1-2 занятия в неделю',
      'Индивидуальный подход',
      'Домашние задания',
      'Поддержка в Telegram',
    ],
    popular: false,
  },
  {
    name: 'Интенсив',
    price: 'от 1 300 ₽',
    period: 'за занятие',
    features: [
      '3-4 занятия в неделю',
      'Индивидуальный подход',
      'Домашние задания',
      'Поддержка в Telegram',
      'Приоритетная поддержка',
    ],
    popular: true,
  },
  {
    name: 'Премиум',
    price: 'от 1 800 ₽',
    period: 'за занятие',
    features: [
      'Индивидуальный график',
      'Персональный куратор',
      'Домашние задания',
      'Поддержка 24/7',
      'Дополнительные материалы',
    ],
    popular: false,
  },
];

export default function Pricing() {
  const scrollToForm = () => {
    const element = document.getElementById('form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Тарифы</h2>
        <p className={styles.subtitle}>
          Выберите подходящий формат обучения
        </p>
        <div className={styles.plans}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.plan} ${plan.popular ? styles.popular : ''}`}
            >
              {plan.popular && <div className={styles.badge}>Популярный</div>}
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.price}>
                <span className={styles.priceValue}>{plan.price}</span>
                <span className={styles.pricePeriod}>{plan.period}</span>
              </div>
              <ul className={styles.features}>
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.feature}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>
              <button
                className={styles.ctaButton}
                onClick={scrollToForm}
              >
                Выбрать тариф
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

