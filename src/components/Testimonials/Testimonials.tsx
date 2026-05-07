import styles from './Testimonials.module.css';

type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  stars: number;
};

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Velocity Labs',
    avatar: 'https://i.pravatar.cc/80?img=47',
    quote: 'Luminary cut our deployment time by 70%. The developer experience is unmatched -- everything just works.',
    stars: 5,
  },
  {
    id: '2',
    name: 'Marcus Webb',
    role: 'Head of Engineering',
    company: 'Orbit Systems',
    avatar: 'https://i.pravatar.cc/80?img=12',
    quote: "We evaluated six platforms before choosing Luminary. It wasn't even close. The analytics alone paid for itself in the first month.",
    stars: 5,
  },
  {
    id: '3',
    name: 'Priya Nair',
    role: 'Product Lead',
    company: 'Helix AI',
    avatar: 'https://i.pravatar.cc/80?img=32',
    quote: 'Our team went from 2-week release cycles to daily deploys. Luminary makes it feel effortless.',
    stars: 5,
  },
  {
    id: '4',
    name: 'James Thornton',
    role: 'Founder',
    company: 'Pulsar',
    avatar: 'https://i.pravatar.cc/80?img=67',
    quote: 'I have tried every tool in this space. Luminary is the only one that scales gracefully from solo dev to a team of 50.',
    stars: 5,
  },
  {
    id: '5',
    name: 'Leila Ahmadi',
    role: 'VP Engineering',
    company: 'NovaTech',
    avatar: 'https://i.pravatar.cc/80?img=25',
    quote: 'SOC 2 compliance was a blocker for us until Luminary. Onboarding was seamless and security is rock-solid.',
    stars: 5,
  },
  {
    id: '6',
    name: 'Tom Okafor',
    role: 'Staff Engineer',
    company: 'Cascade',
    avatar: 'https://i.pravatar.cc/80?img=55',
    quote: 'The API is a joy to work with. Documentation is thorough and the support team responds in minutes, not days.',
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={styles.star}>&#9733;</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.heading}>Loved by teams worldwide</h2>
          <p className={styles.subheading}>
            Don't take our word for it. Here's what teams building with Luminary have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className={styles.card}>
              <Stars count={t.stars} />
              <blockquote className={styles.quote}>{t.quote}</blockquote>
              <div className={styles.author}>
                <img src={t.avatar} alt={t.name} className={styles.avatar} width={40} height={40} />
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role} at {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
