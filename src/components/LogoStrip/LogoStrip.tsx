import styles from './LogoStrip.module.css';

const LOGOS = [
  'Vercel', 'Stripe', 'Linear', 'Notion', 'Figma',
  'GitHub', 'Slack', 'Intercom', 'Loom', 'Framer',
];

export default function LogoStrip() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at the world's best companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...LOGOS, ...LOGOS].map((name, i) => (
            <div key={i} className={styles.logo}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
