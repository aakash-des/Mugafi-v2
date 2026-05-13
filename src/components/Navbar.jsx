import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Products',  href: '#products'  },
  { label: 'About Us',  href: '#about-us'  },
  { label: 'Contests',  href: '#contests'  },
  { label: 'Blogs',     href: '#blogs'     },
]

// ── Inline SVG logo (reused in menu watermark) ───────────────────────────────
function MugafiLogo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 55 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <mask id="nm0" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="42" y="19" width="6" height="6">
        <path d="M47.5106 19.0518H42.6016V24.6134H47.5106V19.0518Z" fill="white"/>
      </mask>
      <g mask="url(#nm0)">
        <path d="M43.1116 23.2463C43.4759 23.1494 43.8483 23.3723 43.9429 23.7438C44.0379 24.1153 43.8195 24.4949 43.4552 24.5915C43.0908 24.6883 42.7184 24.4655 42.6238 24.094C42.5287 23.7225 42.7473 23.3429 43.1116 23.2463Z" fill="#EFEFEF"/>
        <path d="M45.7294 19.1007C46.4898 18.8957 47.2669 19.3672 47.465 20.154C47.6632 20.9407 47.2075 21.7446 46.447 21.9497C45.6866 22.1547 44.9095 21.6829 44.7114 20.8964C44.5132 20.1097 44.9689 19.3054 45.7294 19.1007Z" fill="#EFEFEF"/>
      </g>
      <path fillRule="evenodd" clipRule="evenodd" d="M19.4537 1.64463L27.8567 21.7788L24.5118 0.115552C32.0286 -0.813095 39.3059 3.93224 41.4596 11.591C42.6919 15.9729 42.006 20.4525 39.9093 24.0966L32.7875 7.03243L36.1103 28.5524C34.5521 29.8093 32.7322 30.7832 30.704 31.3762C28.7757 31.94 26.828 32.1101 24.9439 31.933L16.5343 11.7835L19.3971 30.324C15.5918 28.3939 12.564 24.9031 11.3003 20.4091C9.17334 12.846 12.7602 4.9925 19.4537 1.64463Z" fill="#EFEFEF"/>
      <mask id="nm1" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="3" y="13" width="6" height="6">
        <path d="M7.75145 13.5595L3.67188 14.4316L4.5272 18.5914L8.60677 17.7193L7.75145 13.5595Z" fill="white"/>
      </mask>
      <g mask="url(#nm1)">
        <path d="M8.27224 16.0926C6.66992 16.3834 6.42913 16.6254 6.12412 18.2549C5.93104 17.1381 5.75904 16.6672 5.15622 16.3838C4.87968 16.2543 4.51144 16.1631 4.00781 16.0657C5.60859 15.7774 5.84938 15.5353 6.15245 13.9062C6.29713 14.7185 6.4219 15.1871 6.71602 15.4909C7.01094 15.7987 7.46856 15.9392 8.27224 16.0926Z" fill="#EFEFEF"/>
      </g>
      <path d="M10.7241 19.1072C10.7696 19.0886 10.8043 19.1029 10.7608 19.1223C7.03442 20.782 4.94854 22.0569 5.40765 22.5407C6.30707 23.4888 16.6376 21.0405 28.4823 17.0719C40.3266 13.1032 49.1995 9.11735 48.3001 8.16924C47.8413 7.6854 44.9265 8.08596 40.608 9.12166C40.5575 9.13384 40.5549 9.10874 40.6053 9.0952C48.4313 6.98776 53.9963 6.01191 54.7232 6.77831C55.869 7.98635 44.5651 13.0642 29.4759 18.1199C14.3866 23.1758 1.22567 26.295 0.0799314 25.087C-0.64704 24.3205 3.63906 21.9957 10.7241 19.1072Z" fill="#EFEFEF"/>
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  // Overlay refs
  const overlayRef   = useRef(null)
  const layer1Ref    = useRef(null)
  const layer2Ref    = useRef(null)
  const linksRef     = useRef([])
  const closeBtnRef  = useRef(null)
  const busy         = useRef(false)   // prevent mid-animation re-trigger

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Open — liquid wipe bottom → top ─────────────────────────────────────────
  const openMenu = () => {
    if (busy.current) return
    busy.current = true

    const ol  = overlayRef.current
    const l1  = layer1Ref.current
    const l2  = layer2Ref.current
    const lnk = linksRef.current.filter(Boolean)
    const cl  = closeBtnRef.current

    // Reset all elements — close button gets no scale/blur to keep SVG crisp
    gsap.set(ol,  { display: 'block' })
    gsap.set([l1, l2], { scaleY: 0, transformOrigin: 'bottom center' })
    gsap.set(lnk, { opacity: 0, y: 48, filter: 'blur(6px)' })
    gsap.set(cl,  { opacity: 0, rotate: -45, filter: 'none', scale: 1 })

    const tl = gsap.timeline({ onComplete: () => { busy.current = false } })

    // Layer 1 leads by 80 ms — the offset is what makes it feel liquid
    tl.to(l1, { scaleY: 1, duration: 0.72, ease: 'power4.out' }, 0)
    tl.to(l2, { scaleY: 1, duration: 0.72, ease: 'power4.out' }, 0.08)

    // Close button — no scale, no blur: keeps SVG strokes pixel-sharp
    tl.to(cl, { opacity: 1, rotate: 0, duration: 0.4, ease: 'power2.out' }, 0.32)

    // Nav links stagger in with blur
    tl.to(lnk, {
      opacity: 1, y: 0, filter: 'blur(0px)',
      stagger: 0.1, duration: 0.6, ease: 'power3.out',
    }, 0.40)
  }

  // ── Close — wipe top → bottom ────────────────────────────────────────────────
  const closeMenu = (href = null) => {
    if (busy.current) return
    busy.current = true

    const ol  = overlayRef.current
    const l1  = layer1Ref.current
    const l2  = layer2Ref.current
    const lnk = linksRef.current.filter(Boolean)
    const cl  = closeBtnRef.current

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(ol, { display: 'none' })
        busy.current = false
        if (href) window.location.href = href
      },
    })

    // Fade out links (blur is fine on text); close button fades without blur
    tl.to(lnk, {
      opacity: 0, y: -28, filter: 'blur(4px)',
      stagger: 0.05, duration: 0.28, ease: 'power2.in',
    }, 0)
    tl.to(cl, { opacity: 0, rotate: 45, duration: 0.22, ease: 'power2.in' }, 0)

    // Reverse wipe — transform-origin flips to top
    tl.to(l2, {
      scaleY: 0, transformOrigin: 'top center',
      duration: 0.62, ease: 'power4.inOut',
    }, 0.18)
    tl.to(l1, {
      scaleY: 0, transformOrigin: 'top center',
      duration: 0.62, ease: 'power4.inOut',
    }, 0.26)
  }

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <>
      <motion.nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        {/* Logo */}
        <a href="/" className={styles.logo} aria-label="Mugafi home">
          <MugafiLogo className={styles.logoSvg} />
        </a>

        {/* Desktop — links + CTA */}
        <div className={styles.right}>
          <ul className={styles.links}>
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <motion.button
            className={styles.cta}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Products
          </motion.button>
        </div>

        {/* Hamburger — mobile / tablet only */}
        <button
          className={styles.hamburger}
          onClick={openMenu}
          aria-label="Open navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </motion.nav>

      {/* ── Full-screen mobile menu overlay ─────────────────────────────── */}
      <div
        ref={overlayRef}
        className={styles.menuOverlay}
        style={{ display: 'none' }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Layer 1 — leading curtain (animates ~80 ms ahead) */}
        <div ref={layer1Ref} className={styles.menuLayer1} />

        {/* Layer 2 — main curtain + all content */}
        <div ref={layer2Ref} className={styles.menuLayer2}>

          {/* Mugafi logomark watermark */}
          <div className={styles.menuWatermark} aria-hidden="true">
            <MugafiLogo className={styles.menuWatermarkSvg} />
          </div>

          {/* Close × button */}
          <button
            ref={closeBtnRef}
            className={styles.menuCloseBtn}
            onClick={() => closeMenu()}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6"  y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Nav links */}
          <nav className={styles.menuNav}>
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                ref={(el) => { linksRef.current[i] = el }}
                className={styles.menuLink}
                onClick={(e) => { e.preventDefault(); closeMenu(link.href) }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
