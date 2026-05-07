import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const LINKS = [
  {
    title: 'Product',
    items: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  },
  {
    title: 'Developers',
    items: ['Documentation', 'API Reference', 'SDKs', 'Open Source', 'GitHub'],
  },
  {
    title: 'Company',
    items: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Legal',
    items: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <Zap size={16} />
              </div>
              <span className={styles.logoText}>Luminary</span>
            </a>
            <p className={styles.tagline}>
              Build products that people love.
              <br />
              Move fast. Ship beautiful.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            {LINKS.map((col) => (
              <div key={col.title} className={styles.col}>
                <h4 className={styles.colTitle}>{col.title}</h4>
                <ul className={styles.colList}>
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.colLink}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Luminary, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>Made with ♥ for teams everywhere</p>
        </div>
      </div>
    </footer>
  );
}
