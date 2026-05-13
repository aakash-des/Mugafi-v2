import styles from './FooterSection.module.css'

// ── Mugafi logomark — dark fill for light background ──────────────────────────
function MugafiLogo() {
  return (
    <svg
      className={styles.logoSvg}
      viewBox="0 0 55 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <mask id="fm0" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="42" y="19" width="6" height="6">
        <path d="M47.5106 19.0518H42.6016V24.6134H47.5106V19.0518Z" fill="white" />
      </mask>
      <g mask="url(#fm0)">
        <path d="M43.1116 23.2463C43.4759 23.1494 43.8483 23.3723 43.9429 23.7438C44.0379 24.1153 43.8195 24.4949 43.4552 24.5915C43.0908 24.6883 42.7184 24.4655 42.6238 24.094C42.5287 23.7225 42.7473 23.3429 43.1116 23.2463Z" fill="#0a0e1b" />
        <path d="M45.7294 19.1007C46.4898 18.8957 47.2669 19.3672 47.465 20.154C47.6632 20.9407 47.2075 21.7446 46.447 21.9497C45.6866 22.1547 44.9095 21.6829 44.7114 20.8964C44.5132 20.1097 44.9689 19.3054 45.7294 19.1007Z" fill="#0a0e1b" />
      </g>
      <path fillRule="evenodd" clipRule="evenodd" d="M19.4537 1.64463L27.8567 21.7788L24.5118 0.115552C32.0286 -0.813095 39.3059 3.93224 41.4596 11.591C42.6919 15.9729 42.006 20.4525 39.9093 24.0966L32.7875 7.03243L36.1103 28.5524C34.5521 29.8093 32.7322 30.7832 30.704 31.3762C28.7757 31.94 26.828 32.1101 24.9439 31.933L16.5343 11.7835L19.3971 30.324C15.5918 28.3939 12.564 24.9031 11.3003 20.4091C9.17334 12.846 12.7602 4.9925 19.4537 1.64463Z" fill="#0a0e1b" />
      <mask id="fm1" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="3" y="13" width="6" height="6">
        <path d="M7.75145 13.5595L3.67188 14.4316L4.5272 18.5914L8.60677 17.7193L7.75145 13.5595Z" fill="white" />
      </mask>
      <g mask="url(#fm1)">
        <path d="M8.27224 16.0926C6.66992 16.3834 6.42913 16.6254 6.12412 18.2549C5.93104 17.1381 5.75904 16.6672 5.15622 16.3838C4.87968 16.2543 4.51144 16.1631 4.00781 16.0657C5.60859 15.7774 5.84938 15.5353 6.15245 13.9062C6.29713 14.7185 6.4219 15.1871 6.71602 15.4909C7.01094 15.7987 7.46856 15.9392 8.27224 16.0926Z" fill="#0a0e1b" />
      </g>
      <path d="M10.7241 19.1072C10.7696 19.0886 10.8043 19.1029 10.7608 19.1223C7.03442 20.782 4.94854 22.0569 5.40765 22.5407C6.30707 23.4888 16.6376 21.0405 28.4823 17.0719C40.3266 13.1032 49.1995 9.11735 48.3001 8.16924C47.8413 7.6854 44.9265 8.08596 40.608 9.12166C40.5575 9.13384 40.5549 9.10874 40.6053 9.0952C48.4313 6.98776 53.9963 6.01191 54.7232 6.77831C55.869 7.98635 44.5651 13.0642 29.4759 18.1199C14.3866 23.1758 1.22567 26.295 0.0799314 25.087C-0.64704 24.3205 3.63906 21.9957 10.7241 19.1072Z" fill="#0a0e1b" />
    </svg>
  )
}

// ── Social icons — proper brand SVGs, all 24 × 24 viewBox ─────────────────────
// Using inline paths avoids the preserveAspectRatio="none" distortion that
// Figma's exported SVG assets carry.
function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.2 2.25h6.813l4.258 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

function IconDiscord() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function IconTelegram() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Home',     href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Blogs',    href: '#blogs' },
]

const SOCIALS = [
  { label: 'X (Twitter)', href: '#', Icon: IconX },
  { label: 'Discord',     href: '#', Icon: IconDiscord },
  { label: 'LinkedIn',    href: '#', Icon: IconLinkedIn },
  { label: 'Telegram',    href: '#', Icon: IconTelegram },
  { label: 'Facebook',    href: '#', Icon: IconFacebook },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function FooterSection() {
  return (
    <section className={styles.section}>

      {/* Background video */}
      <video
        className={styles.video}
        src="/videos/Join_the_revolution.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Frosted glass footer panel */}
      <footer className={styles.panel} aria-label="Site footer">
        <div className={styles.inner}>

          {/* Top row: brand | socials | links */}
          <div className={styles.topRow}>

            <div className={styles.brand}>
              <MugafiLogo />
              <p className={styles.tagline}>
                AI-Powered<br />Multiverse of Imagination
              </p>
            </div>

            <nav className={styles.socials} aria-label="Social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} className={styles.socialBtn} aria-label={label}>
                  <Icon />
                </a>
              ))}
            </nav>

            <div className={styles.linksCol}>
              <span className={styles.linksLabel}>Links</span>
              <div className={styles.linksGrid}>
                {NAV_LINKS.map((link) => (
                  <a key={link.label} href={link.href} className={styles.navLink}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className={styles.rule} aria-hidden="true" />

          {/* Bottom row: copyright | legal */}
          <div className={styles.bottomRow}>
            <span className={styles.copyright}>© 2026 Mugafi</span>
            <nav className={styles.legal} aria-label="Legal">
              <a href="#" className={styles.legalLink}>Terms</a>
              <a href="#" className={styles.legalLink}>Privacy</a>
            </nav>
          </div>

        </div>
      </footer>

    </section>
  )
}
