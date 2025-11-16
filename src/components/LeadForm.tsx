"use client";

import { useState, FormEvent } from "react";
import styles from "./LeadForm.module.scss";

export interface LeadFormValues {
  name: string;
  email: string;
  telegram: string;
  level: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  consent?: string;
}

export default function LeadForm() {
  const [formData, setFormData] = useState<LeadFormValues>({
    name: "",
    email: "",
    telegram: "",
    level: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Имя обязательно для заполнения";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email обязателен для заполнения";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Некорректный формат email";
      }
    }

    if (!formData.consent) {
      newErrors.consent = "Необходимо согласие на обработку данных";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus("idle");
    setSubmitMessage("");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          telegram: formData.telegram || undefined,
          level: formData.level || undefined,
          message: formData.message || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        setSubmitMessage(
          "Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время."
        );

        setFormData({
          name: "",
          email: "",
          telegram: "",
          level: "",
          message: "",
          consent: false,
        });

        setTimeout(() => {
          setSubmitStatus("idle");
          setSubmitMessage("");
        }, 5000);
      } else {
        setSubmitStatus("error");
        setSubmitMessage(
          data.message || "Ошибка отправки заявки. Попробуйте позже."
        );
      }
    } catch (error) {
      console.error("Ошибка отправки формы:", error);
      setSubmitStatus("error");
      setSubmitMessage("Ошибка отправки заявки. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.name.trim() &&
    formData.email.trim() &&
    formData.consent &&
    !isSubmitting;

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Имя <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`${styles.input} ${
              errors.name ? styles.inputError : ""
            }`}
            placeholder="Ваше имя"
            disabled={isSubmitting}
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email <span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`${styles.input} ${
              errors.email ? styles.inputError : ""
            }`}
            placeholder="your@email.com"
            disabled={isSubmitting}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="telegram" className={styles.label}>
            Telegram
          </label>
          <input
            type="text"
            id="telegram"
            name="telegram"
            value={formData.telegram}
            onChange={handleChange}
            className={styles.input}
            placeholder="@username (необязательно)"
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="level" className={styles.label}>
            Уровень английского
          </label>
          <select
            id="level"
            name="level"
            value={formData.level}
            onChange={handleChange}
            className={styles.select}
            disabled={isSubmitting}
          >
            <option value="">Выберите уровень</option>
            <option value="A1">A1 — Начальный</option>
            <option value="A2">A2 — Элементарный</option>
            <option value="B1">B1 — Средний</option>
            <option value="B2">B2 — Выше среднего</option>
            <option value="C1">C1 — Продвинутый</option>
            <option value="unknown">Не знаю</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>
            Комментарий / цель обучения
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={styles.textarea}
            placeholder="Расскажите о ваших целях в изучении английского..."
            rows={4}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className={styles.checkbox}
              disabled={isSubmitting}
            />
            <span className={styles.checkboxText}>
              Я согласен(а) на обработку персональных данных{" "}
              <span className={styles.required}>*</span>
            </span>
          </label>
          {errors.consent && (
            <span className={styles.error}>{errors.consent}</span>
          )}
        </div>

        {submitStatus === "success" && (
          <div className={styles.toastSuccess}>{submitMessage}</div>
        )}

        {submitStatus === "error" && (
          <div className={styles.toastError}>{submitMessage}</div>
        )}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={!isFormValid}
        >
          {isSubmitting ? "Отправка..." : "Записаться на пробный урок"}
        </button>
      </form>
    </div>
  );
}
