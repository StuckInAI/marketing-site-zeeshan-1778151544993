import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.grid} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Star size={12} fill="currentColor" />
          <span>Trusted by 50,000+ teams worldwide</span>
        </div>

        <h1 className={styles.heading}>
          Build products that
          <br />
          <span className={styles.headingGradient}>people love</span>
        </h1>

        <p className={styles.subheading}>
          Luminary gives your team the tools to design, collaborate, and ship
          beautiful products at the speed of thought — no compromises.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={16} />
          </a>
          <button className={styles.secondaryBtn}>
            <div className={styles.playIcon}>
              <Play size={12} fill="currentColor" />
            </div>
            Watch demo
          </button>
        </div>

        <div className={styles.socialProof}>
          <div className={styles.avatars}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={styles.avatar} style={{ backgroundImage: `url(https://i.pravatar.cc/40?img=${i + 10})`, backgroundSize: 'cover' }} />
            ))}
          </div>
          <p className={styles.socialText}>
            <strong>4.9/5</strong> from over 2,000 reviews
          </p>
        </div>

        <div className={styles.heroCard}>
          <div className={styles.heroCardInner}>
            <div className={styles.heroCardHeader}>
              <div className={styles.dots}>
                <span className={styles.dot} style={{ background: '#f87171' }} />
                <span className={styles.dot} style={{ background: '#fbbf24' }} />
                <span className={styles.dot} style={{ background: '#34d399' }} />
              </div>
              <span className={styles.heroCardTitle}>dashboard.tsx</span>
            </div>
            <div className={styles.heroCardBody}>
              <div className={styles.mockMetrics}>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>98.7%</span>
                  <span className={styles.metricLabel}>Uptime</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>12ms</span>
                  <span className={styles.metricLabel}>Latency</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>+24%</span>
                  <span className={styles.metricLabel}>Growth</span>
                </div>
              </div>
              <div className={styles.mockChart}>
                {[40, 65, 45, 80, 55, 90, 70, 95, 60, 88, 72, 100].map((h, i) => (
                  <div
                    key={i}
                    className={styles.bar}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
