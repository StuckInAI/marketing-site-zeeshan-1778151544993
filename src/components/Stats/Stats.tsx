import styles from './Stats.module.css';
import type { Stat } from '@/types';

const STATS: Stat[] = [
  { value: '50K+', label: 'Teams worldwide' },
  { value: '2.4B', label: 'Actions processed daily' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '< 10ms', label: 'Average response time' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {STATS.map((stat, i) => (
          <div key={i} className={styles.stat}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
