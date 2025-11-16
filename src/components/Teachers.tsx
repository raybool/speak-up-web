"use client";

import styles from "./Teachers.module.scss";

const teachers = [
  {
    name: "Анна Петрова",
    experience: "8 лет опыта",
    description:
      "Специализируется на подготовке к международным экзаменам и деловому английскому",
    avatar: "👩‍🏫",
  },
  {
    name: "Михаил Соколов",
    experience: "10 лет опыта",
    description:
      "Эксперт в разговорном английском и преодолении языкового барьера",
    avatar: "👨‍🏫",
  },
  {
    name: "Елена Иванова",
    experience: "6 лет опыта",
    description: "Помогает начинающим студентам заложить крепкий фундамент",
    avatar: "👩‍💼",
  },
];

export default function Teachers() {
  return (
    <section id="teachers" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Наши преподаватели</h2>
        <p className={styles.subtitle}>
          Опытные педагоги с международными сертификатами и индивидуальным
          подходом
        </p>
        <div className={styles.teachers}>
          {teachers.map((teacher, index) => (
            <div key={index} className={styles.teacher}>
              <div className={styles.avatar}>{teacher.avatar}</div>
              <h3 className={styles.teacherName}>{teacher.name}</h3>
              <p className={styles.experience}>{teacher.experience}</p>
              <p className={styles.description}>{teacher.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
