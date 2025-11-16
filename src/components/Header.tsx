'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.scss';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => scrollToSection('hero')}>
          SpeakUp!
        </div>
        <nav className={styles.nav}>
          <a href="#target" onClick={(e) => { e.preventDefault(); scrollToSection('target'); }}>
            Кому подойдёт
          </a>
          <a href="#format" onClick={(e) => { e.preventDefault(); scrollToSection('format'); }}>
            Формат обучения
          </a>
          <a href="#teachers" onClick={(e) => { e.preventDefault(); scrollToSection('teachers'); }}>
            Преподаватели
          </a>
          <a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection('reviews'); }}>
            Отзывы
          </a>
          <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>
            Тарифы
          </a>
          <a href="#contacts" onClick={(e) => { e.preventDefault(); scrollToSection('contacts'); }}>
            Контакты
          </a>
        </nav>
        <button
          className={styles.ctaButton}
          onClick={() => scrollToSection('form')}
        >
          Пробный урок
        </button>
      </div>
    </header>
  );
}

