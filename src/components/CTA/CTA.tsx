import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.glow} />
          <div className={styles.content}>
            <div className={styles.iconWrapper}>
              <Sparkles size={28} />
            </div>
            <h2 className={styles.heading}>
              Ready to build something
              <br />
              <span className={styles.headingGradient}>extraordinary?</span>
            </h2>
            <p className={styles.subheading}>
              Join 50,000+ teams already building the future with Luminary.
              Start free — no credit card required.
            </p>
            <div className={styles.actions}>
              <a href="#pricing" className={styles.primaryBtn}>
                Get started for free
                <ArrowRight size={16} />
              </a>
              <a href="#" className={styles.secondaryBtn}>Talk to sales</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
