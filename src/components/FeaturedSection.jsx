import { Fragment } from 'react'
import { motion } from 'framer-motion'
import styles from './FeaturedSection.module.css'

// ── Animation config (mirrors HeroSection conventions) ────────────────────────
const ease = [0.22, 1, 0.36, 1]

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0 } },
}

const wordIn = {
  hidden: { opacity: 0, filter: 'blur(10px)', y: 6 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.65, ease } },
}

const fadeBlurIn = {
  hidden: { opacity: 0, filter: 'blur(6px)', y: 6 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.7, ease } },
}

const logosStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
}

const logoIn = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease } },
}

// ── Headline words ────────────────────────────────────────────────────────────
const HEADLINE_WORDS = ['Featured', 'in', 'some', 'of', 'the', 'most', 'influential', 'places']

const LOGOS = [
  { src: '/logos/Singpaore-fintech.svg', alt: 'Singapore Fintech Festival', className: 'logoFintech' },
  { src: '/logos/IMDB_Logo.svg',         alt: 'IMDb',                        className: 'logoImdb'    },
  { src: '/logos/Festival-de-cannes.svg', alt: 'Festival de Cannes',         className: 'logoCannes'  },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function FeaturedSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* Headline — word-by-word blur-in, wraps naturally at any viewport */}
        <motion.h2
          className={styles.headline}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {HEADLINE_WORDS.map((word, i) => (
            <Fragment key={i}>
              <motion.span className={styles.word} variants={wordIn}>{word}</motion.span>
              {' '}
            </Fragment>
          ))}
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className={styles.subtext}
          variants={fadeBlurIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          Our sheer commitment to excellence has been noticed across various platforms.
        </motion.p>

        {/* Logos row */}
        <motion.div
          className={styles.logosRow}
          variants={logosStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {LOGOS.map((logo) => (
            <motion.img
              key={logo.alt}
              variants={logoIn}
              className={`${styles.logo} ${styles[logo.className]}`}
              src={logo.src}
              alt={logo.alt}
              draggable={false}
            />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
