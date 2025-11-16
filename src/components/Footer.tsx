'use client';

import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <div className={styles.logo}>SpeakUp!</div>
            <p className={styles.tagline}>
              Онлайн-школа английского языка с живыми уроками
            </p>
          </div>
          <div className={styles.links}>
            <h3 className={styles.linksTitle}>Информация</h3>
            <a href="#" className={styles.link}>Политика конфиденциальности</a>
            <a href="#" className={styles.link}>Договор-оферта</a>
          </div>
          <div className={styles.contacts}>
            <h3 className={styles.contactsTitle}>Контакты</h3>
            <a href="mailto:info@speakup.ru" className={styles.contact}>
              📧 info@speakup.ru
            </a>
            <a href="https://t.me/speakup_school" className={styles.contact} target="_blank" rel="noopener noreferrer">
              💬 @speakup_school
            </a>
          </div>
        </div>
        <div className={styles.copyright}>
          <p>© {new Date().getFullYear()} SpeakUp! Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}

