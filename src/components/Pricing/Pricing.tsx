import { Check } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';
import type { PricingTier } from '@/types';

const TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'month',
    description: 'Perfect for indie developers and small side projects.',
    features: [
      'Up to 3 projects',
      '10,000 API requests/mo',
      'Community support',
      'Basic analytics',
      '1 team member',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: 'month',
    description: 'For growing teams that need more power and collaboration.',
    features: [
      'Unlimited projects',
      '5M API requests/mo',
      'Priority support',
      'Advanced analytics',
      'Up to 20 team members',
      'Custom domains',
      'SSO / SAML',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For large organizations with custom security and compliance needs.',
    features: [
      'Everything in Pro',
      'Unlimited API requests',
      'Dedicated support',
      'SLA guarantee',
      'Unlimited team members',
      'Audit logs',
      'Custom contracts',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.heading}>Simple, transparent pricing</h2>
          <p className={styles.subheading}>
            Start for free. Upgrade when you're ready. No hidden fees, no lock-in.
          </p>
        </div>

        <div className={styles.grid}>
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={clsx(styles.card, tier.highlighted && styles.highlighted)}
            >
              {tier.highlighted && (
                <div className={styles.badge}>Most popular</div>
              )}
              <div className={styles.cardHeader}>
                <h3 className={styles.tierName}>{tier.name}</h3>
                <p className={styles.tierDesc}>{tier.description}</p>
              </div>
              <div className={styles.priceRow}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>{tier.price}</span>
                <span className={styles.period}>/{tier.period}</span>
              </div>
              <ul className={styles.features}>
                {tier.features.map((feature) => (
                  <li key={feature} className={styles.feature}>
                    <Check size={16} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={clsx(styles.ctaBtn, tier.highlighted && styles.ctaBtnHighlighted)}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
