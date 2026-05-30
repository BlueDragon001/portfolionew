'use client';

import styles from './TestimonialCard.module.css';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div className={styles.avatar}>{testimonial.avatar}</div>

        <div className={styles.textContent}>
          <p className={styles.text}>{testimonial.text}</p>

          <div className={styles.ratingStars}>
            {[...Array(testimonial.rating)].map((_, i) => (
              <span key={i} className={styles.star}>
                ★
              </span>
            ))}
          </div>

          <div className={styles.author}>
            <p className={styles.authorName}>{testimonial.name}</p>
            <p className={styles.authorRole}>{testimonial.role}</p>
          </div>
        </div>
      </div>

      <div className={styles.cubeEdges} />
    </div>
  );
}
