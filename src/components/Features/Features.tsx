import { Zap, Shield, Layers, BarChart2, Globe, Lock } from 'lucide-react';
import styles from './Features.module.css';

const FEATURES = [
  {
    id: 'speed',
    Icon: Zap,
    title: 'Lightning Fast',
    description: 'Built on a high-performance runtime that delivers sub-10ms response times, even under heavy load.',
    color: '#fbbf24',
  },
  {
    id: 'security',
    Icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular permission controls.',
    color: '#34d399',
  },
  {
    id: 'layers',
    Icon: Layers,
    title: 'Modular by Design',
    description: 'Compose your ideal workflow with plug-and-play integrations for every tool in your stack.',
    color: '#7c6ef7',
  },
  {
    id: 'analytics',
    Icon: BarChart2,
    title: 'Deep Analytics',
    description: 'Track every metric that matters with real-time dashboards and automated weekly reports.',
    color: '#e879f9',
  },
  {
    id: 'global',
    Icon: Globe,
    title: 'Global CDN',
    description: 'Serve your users from 32 edge locations worldwide for consistently fast experiences.',
    color: '#38bdf8',
  },
  {
    id: 'privacy',
    Icon: Lock,
    title: 'Data Privacy',
    description: 'GDPR, CCPA, and HIPAA compliant. Your data stays yours — always.',
    color: '#f87171',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Everything you need</span>
          <h2 className={styles.heading}>Features built for modern teams</h2>
          <p className={styles.subheading}>
            We obsessed over every detail so you don't have to. Luminary ships with everything
            your team needs to move fast and build with confidence.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map(({ id, Icon, title, description, color }) => (
            <div key={id} className={styles.card}>
              <div className={styles.iconWrapper} style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                <Icon size={22} color={color} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
