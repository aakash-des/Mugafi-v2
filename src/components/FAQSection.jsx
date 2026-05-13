import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './FAQSection.module.css'

// ── Shared easing curve ───────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1]

// ── FAQ data ──────────────────────────────────────────────────────────────────
// left   → % of inner container (max-width 1440 px), keeps all cards on-screen
// top    → px from inner top
// floatY → float amplitude in px (subtle, organic variance per card)
// floatDur → one full oscillation in seconds
// floatDelay → stagger the start so cards don't pulse in sync
const FAQS = [
  {
    num: 'Q 1',
    question: 'Does Mugafi own any of the content that I create?',
    answer:
      'No. Everything you write belongs entirely to you. Mugafi only provides the tools and platform to help you create, analyse, and share your work.',
    rotate: 0,
    watermark: '/faq-watermarks/wm-1.svg',
    left: '14%',
    top: 380,
    floatY: 10,
    floatDur: 3.8,
    floatDelay: 0,
  },
  {
    num: 'Q 2',
    question: 'Is my screenplay private?',
    answer:
      'Absolutely. Your screenplay is completely private by default. You decide who can view or collaborate — no one else can access it without your permission.',
    rotate: 2.03,
    watermark: '/faq-watermarks/wm-2.svg',
    left: '31%',
    top: 555,
    floatY: 8,
    floatDur: 4.2,
    floatDelay: 0.5,
  },
  {
    num: 'Q 3',
    question: 'How does script analysis work?',
    answer:
      'Our AI reads your screenplay and evaluates structure, character arcs, dialogue, and pacing — delivering clear, actionable feedback within minutes.',
    rotate: -5.33,
    watermark: '/faq-watermarks/wm-3.svg',
    left: '47%',
    top: 368,
    floatY: 12,
    floatDur: 3.5,
    floatDelay: 1.0,
  },
  {
    num: 'Q 4',
    question: 'How are IP opportunities evaluated?',
    answer:
      'Our team assesses originality, market fit, and audience potential. Qualifying projects are then matched with suitable production and distribution partners.',
    rotate: 2.78,
    watermark: '/faq-watermarks/wm-4.svg',
    left: '62%',
    top: 552,
    floatY: 9,
    floatDur: 4.5,
    floatDelay: 0.3,
  },
  {
    num: 'Q 5',
    question: 'Can teams collaborate?',
    answer:
      'Yes! Invite collaborators, set their permissions, and co-write in real time. Every change is tracked so you always have a full version history.',
    rotate: -15.32,
    watermark: '/faq-watermarks/wm-5.svg',
    left: '76%',
    top: 362,
    floatY: 11,
    floatDur: 3.9,
    floatDelay: 0.8,
  },
]

// ── FAQCard ───────────────────────────────────────────────────────────────────
// Extracted as its own component so each card can own its ref, isInView, and
// flipped state independently.
function FAQCard({ faq, index }) {
  // ref on the wrapper lets useInView measure the card's true viewport position
  const wrapperRef = useRef(null)
  const isInView = useInView(wrapperRef, { once: true, amount: 0.15 })

  const [flipped, setFlipped] = useState(false)

  return (
    <div
      ref={wrapperRef}
      className={styles.cardWrapper}
      style={{
        left: faq.left,
        top: faq.top,
        transform: `rotate(${faq.rotate}deg)`,
      }}
    >
      {/* ── Entrance animation layer ──────────────────────────────────── */}
      {/* Fades + rises in once the card scrolls into view */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        animate={
          isInView
            ? { opacity: 1, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, y: 30, filter: 'blur(8px)' }
        }
        transition={{ duration: 0.65, ease, delay: index * 0.1 }}
      >
        {/* ── Floating layer ────────────────────────────────────────────── */}
        {/* Runs continuously; different speed + amplitude per card */}
        <motion.div
          animate={{ y: [0, -faq.floatY, 0] }}
          transition={{
            duration: faq.floatDur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: faq.floatDelay,
          }}
        >
          {/* ── 3-D flip scene ───────────────────────────────────────────── */}
          <div
            className={styles.cardScene}
            onClick={() => setFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`${faq.num}: tap to ${flipped ? 'see question' : 'see answer'}`}
            onKeyDown={(e) => e.key === 'Enter' && setFlipped((prev) => !prev)}
          >
            <div className={`${styles.cardInner} ${flipped ? styles.flipped : ''}`}>

              {/* Front — Q number + question + watermark */}
              <div className={styles.cardFront}>
                <div className={styles.cardNum}>{faq.num}</div>
                <div className={styles.cardQuestion}>{faq.question}</div>

                <div className={styles.cardWm} aria-hidden="true">
                  <div className={styles.cardWmInner}>
                    <img src={faq.watermark} alt="" draggable={false} />
                  </div>
                </div>
              </div>

              {/* Back — Q number + answer */}
              <div className={styles.cardBack}>
                <div className={styles.cardNum}>{faq.num}</div>
                <p className={styles.cardAnswer}>{faq.answer}</p>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// ── FAQSection ────────────────────────────────────────────────────────────────
export default function FAQSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.4 })

  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* Heading + subtext */}
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={
            headerInView
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 20, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.7, ease }}
        >
          <h2 className={styles.heading}>Common questions we generally receive</h2>
          <p className={styles.subtext}>
            Every selected project is a masterclass of its own. We make sure that
            all the stakeholders get to be a part of the success.
          </p>
        </motion.div>

        {/* Scattered cards container */}
        <div className={styles.cardsStrip}>
          {FAQS.map((faq, i) => (
            <FAQCard key={faq.num} faq={faq} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
