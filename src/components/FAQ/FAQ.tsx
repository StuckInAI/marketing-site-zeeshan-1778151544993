import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './FAQ.module.css';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

const FAQS: FAQItem[] = [
  {
    id: '1',
    question: 'How does the free plan work?',
    answer: 'The Starter plan is completely free, forever. No credit card required. You get access to up to 3 projects, 10,000 API requests per month, and community support. Upgrade at any time when your needs grow.',
  },
  {
    id: '2',
    question: 'Can I cancel my subscription at any time?',
    answer: "Yes, absolutely. There are no long-term commitments. You can cancel your subscription at any time from your account settings. You'll retain access to paid features until the end of your current billing period.",
  },
  {
    id: '3',
    question: 'Do you offer a free trial for Pro?',
    answer: "Yes! We offer a 14-day free trial for the Pro plan -- no credit card required. You'll get full access to all Pro features so you can evaluate whether it's the right fit for your team.",
  },
  {
    id: '4',
    question: 'How secure is my data?',
    answer: 'Security is our top priority. We are SOC 2 Type II certified, use AES-256 encryption at rest, and TLS 1.3 in transit. We perform regular penetration tests and maintain a responsible disclosure program.',
  },
  {
    id: '5',
    question: 'Do you support self-hosted deployments?',
    answer: 'Self-hosted deployments are available on our Enterprise plan. We provide Docker images, Helm charts for Kubernetes, and dedicated onboarding support to get you up and running.',
  },
  {
    id: '6',
    question: 'What integrations are available?',
    answer: 'Luminary integrates with over 200 tools including GitHub, Slack, Jira, Linear, Figma, Notion, Datadog, PagerDuty, and many more. We also provide a full REST and GraphQL API to build custom integrations.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => setOpen(open === id ? null : id);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.heading}>Frequently asked questions</h2>
          <p className={styles.subheading}>
            Got questions? We have answers. If you don't see what you're looking for,
            reach out to our support team.
          </p>
        </div>

        <div className={styles.list}>
          {FAQS.map((item) => (
            <div key={item.id} className={clsx(styles.item, open === item.id && styles.open)}>
              <button
                className={styles.question}
                onClick={() => toggle(item.id)}
                aria-expanded={open === item.id}
              >
                <span>{item.question}</span>
                <ChevronDown size={18} className={styles.chevron} />
              </button>
              <div className={styles.answerWrapper}>
                <p className={styles.answer}>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
