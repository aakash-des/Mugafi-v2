import { useRef, useEffect, useState, useCallback, Fragment } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './HeroSection.module.css'

gsap.registerPlugin(ScrollTrigger)

// ── Constants ─────────────────────────────────────────────────────────────────
const SEQ1_FRAMES  = 193
const SEQ2_FRAMES  = 120
const SEQ3_FRAMES  = 120
const SEQ4_FRAMES  = 120
const SEQ5_FRAMES  = 88
const SEQ6_FRAMES  = 120
const SEQ7_FRAMES  = 225
const TOTAL_FRAMES = SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES + SEQ5_FRAMES + SEQ6_FRAMES + SEQ7_FRAMES // 986
const PX_PER_FRAME = 70

// Interpolation — base rate per normalised 16.67 ms tick (time-compensated in rAF)
const LERP_FACTOR  = 0.12

// ── Scroll thresholds (normalised 0–1) ────────────────────────────────────────
const HERO_SHOW_END   = 20  / TOTAL_FRAMES
const HERO_FADE_END   = 38  / TOTAL_FRAMES
// Sky text: ezgif-frame-112 → ezgif-frame-190.
// framer-motion denominator ≈ sectionH (TOTAL_FRAMES*PX + vH), not TOTAL_FRAMES*PX,
// so raw frame/433 overshoots by ~3%. These values compensate for that offset.
const SKY_TEXT_IN     = 108 / TOTAL_FRAMES
const SKY_TEXT_FULL   = 114 / TOTAL_FRAMES
const SKY_TEXT_FADE   = 179 / TOTAL_FRAMES
const SKY_TEXT_OUT    = 185 / TOTAL_FRAMES
const SEQ2_START_IDX  = SEQ1_FRAMES
const SEQ2_TEXT_START = (SEQ2_START_IDX + 44) / TOTAL_FRAMES
const SEQ2_TEXT_END   = (SEQ2_START_IDX + 57) / TOTAL_FRAMES
const SEQ2_BLUR_START = (SEQ2_START_IDX + 85) / TOTAL_FRAMES
const SEQ2_BLUR_END   = (SEQ2_START_IDX + 100) / TOTAL_FRAMES
const SEQ3_START_IDX  = SEQ1_FRAMES + SEQ2_FRAMES
const SEQ3_TEXT_START = (SEQ3_START_IDX + 69)  / TOTAL_FRAMES
const SEQ3_TEXT_END   = (SEQ3_START_IDX + 82)  / TOTAL_FRAMES
const SEQ3_BLUR_START = (SEQ3_START_IDX + 104) / TOTAL_FRAMES
const SEQ3_BLUR_END   = (SEQ3_START_IDX + 117) / TOTAL_FRAMES

// Sequence 4 — Pulse analyser
const SEQ4_START_IDX   = SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES // 433
// First text panel: frame 28 in → frame 70 out
const SEQ4_T1_IN       = (SEQ4_START_IDX + 26)  / TOTAL_FRAMES
const SEQ4_T1_FULL     = (SEQ4_START_IDX + 35)  / TOTAL_FRAMES
const SEQ4_T1_FADE     = (SEQ4_START_IDX + 62)  / TOTAL_FRAMES
const SEQ4_T1_OUT      = (SEQ4_START_IDX + 70)  / TOTAL_FRAMES
// Second text panel: frame 80 in → blur out at frame 108–118
const SEQ4_T2_IN       = (SEQ4_START_IDX + 78)  / TOTAL_FRAMES
const SEQ4_T2_FULL     = (SEQ4_START_IDX + 88)  / TOTAL_FRAMES
const SEQ4_T2_FADE     = (SEQ4_START_IDX + 108) / TOTAL_FRAMES
const SEQ4_T2_OUT      = (SEQ4_START_IDX + 118) / TOTAL_FRAMES

// Sequence 5 — expert lenses cards (88 frames total)
const SEQ5_START_IDX   = SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES // 553
// Text + cards: show at frame 10, fade out before end (~frame 72–82)
const SEQ5_TEXT_START  = (SEQ5_START_IDX + 8)   / TOTAL_FRAMES
const SEQ5_TEXT_FULL   = (SEQ5_START_IDX + 18)  / TOTAL_FRAMES
const SEQ5_BLUR_START  = (SEQ5_START_IDX + 72)  / TOTAL_FRAMES
const SEQ5_BLUR_END    = (SEQ5_START_IDX + 82)  / TOTAL_FRAMES

// Sequence 6 — Launchpad (120 frames total)
const SEQ6_START_IDX   = SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES + SEQ5_FRAMES // 641
// First panel: frame 20 in → frame 65 out
const SEQ6_T1_IN       = (SEQ6_START_IDX + 18)  / TOTAL_FRAMES
const SEQ6_T1_FULL     = (SEQ6_START_IDX + 28)  / TOTAL_FRAMES
const SEQ6_T1_FADE     = (SEQ6_START_IDX + 55)  / TOTAL_FRAMES
const SEQ6_T1_OUT      = (SEQ6_START_IDX + 65)  / TOTAL_FRAMES
// Second panel: frame 70 in → holds to very end of seq6 (frame 120)
const SEQ6_T2_IN       = (SEQ6_START_IDX + 68)  / TOTAL_FRAMES
const SEQ6_T2_FULL     = (SEQ6_START_IDX + 78)  / TOTAL_FRAMES
const SEQ6_T2_FADE     = (SEQ6_START_IDX + 117) / TOTAL_FRAMES
const SEQ6_T2_OUT      = (SEQ6_START_IDX + 120) / TOTAL_FRAMES

// Sequence 7 — Launchpad stats + finale (225 frames)
const SEQ7_START_IDX   = SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES + SEQ5_FRAMES + SEQ6_FRAMES // 761
// Panel 1: "Invest in IP's seamlessly…" — frame 10 in → frame 100 out
const SEQ7_T1_IN       = (SEQ7_START_IDX + 8)   / TOTAL_FRAMES
const SEQ7_T1_FULL     = (SEQ7_START_IDX + 18)  / TOTAL_FRAMES
const SEQ7_T1_FADE     = (SEQ7_START_IDX + 88)  / TOTAL_FRAMES
const SEQ7_T1_OUT      = (SEQ7_START_IDX + 100) / TOTAL_FRAMES
// Panel 2: "Follow along our journey…" — frame 110 in → holds to end
const SEQ7_T2_IN       = (SEQ7_START_IDX + 108) / TOTAL_FRAMES
const SEQ7_T2_FULL     = (SEQ7_START_IDX + 118) / TOTAL_FRAMES
const SEQ7_T2_FADE     = (SEQ7_START_IDX + 215) / TOTAL_FRAMES
const SEQ7_T2_OUT      = (SEQ7_START_IDX + 225) / TOTAL_FRAMES

// ── Frame path helper ─────────────────────────────────────────────────────────
function getFramePath(idx) {
  const i = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx))
  if (i < SEQ1_FRAMES)
    return `/frames/seq1/ezgif-frame-${String(i + 1).padStart(3, '0')}.png`
  if (i < SEQ1_FRAMES + SEQ2_FRAMES)
    return `/frames/seq2/ezgif-frame-${String(i - SEQ1_FRAMES + 1).padStart(3, '0')}.png`
  if (i < SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES)
    return `/frames/seq3/ezgif-frame-${String(i - SEQ1_FRAMES - SEQ2_FRAMES + 1).padStart(3, '0')}.png`
  if (i < SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES)
    return `/frames/seq4/ezgif-frame-${String(i - SEQ1_FRAMES - SEQ2_FRAMES - SEQ3_FRAMES + 1).padStart(3, '0')}.png`
  if (i < SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES + SEQ5_FRAMES)
    return `/frames/seq5/ezgif-frame-${String(i - SEQ1_FRAMES - SEQ2_FRAMES - SEQ3_FRAMES - SEQ4_FRAMES + 1).padStart(3, '0')}.png`
  if (i < SEQ1_FRAMES + SEQ2_FRAMES + SEQ3_FRAMES + SEQ4_FRAMES + SEQ5_FRAMES + SEQ6_FRAMES)
    return `/frames/seq6/ezgif-frame-${String(i - SEQ1_FRAMES - SEQ2_FRAMES - SEQ3_FRAMES - SEQ4_FRAMES - SEQ5_FRAMES + 1).padStart(3, '0')}.png`
  return `/frames/seq7/ezgif-frame-${String(i - SEQ1_FRAMES - SEQ2_FRAMES - SEQ3_FRAMES - SEQ4_FRAMES - SEQ5_FRAMES - SEQ6_FRAMES + 1).padStart(3, '0')}.png`
}

// ── Animation variants ────────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1]

const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.10, delayChildren: 0 } },
}
const wordIn = {
  hidden:  { opacity: 0, filter: 'blur(10px)', y: 6 },
  visible: { opacity: 1, filter: 'blur(0px)',  y: 0, transition: { duration: 0.65, ease } },
}
const fadeBlurIn = {
  hidden:  { opacity: 0, filter: 'blur(6px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.75, ease } },
}
const lineIn = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 0.5, ease } },
}
const slideUpIn = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}
const cardIn = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.55, ease } },
}
const cardsStagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0 } },
}

// ── Content ───────────────────────────────────────────────────────────────────
const HERO_WORDS     = ['Beyond', 'this', 'door', 'lies', 'the', 'world', 'of']
const SEQ2_HEADLINE_1 = ['Introducing', 'Ved']
const SEQ2_HEADLINE_2 = ['Your', 'solution', 'to', 'blank', 'page', 'anxiety']
const SEQ3_HEADLINE   = ['Ved', 'brings', 'you', 'clarity,', 'speed', 'and', 'closer', 'to', 'studios']
const SEQ6_HEADLINE_1 = ['Perfect,', 'your', 'script', 'is', 'final.', 'Now', "it's", 'time', 'to', 'fund', 'your', 'story']
const SEQ6_HEADLINE_2 = ['Introducing', 'Launchpad']
const SEQ7_HEADLINE_1 = ['Invest', 'in', "IP's", 'seamlessly', 'with', 'your', 'crypto', 'tokens']
const SEQ7_STATS = [
  { stat: '3',     label: "New IP's/ month" },
  { stat: '80%',   label: 'APR'             },
  { stat: '100%',  label: 'Safe & Compliant' },
  { stat: '200K+', label: 'Raised so far'   },
]
const SEQ7_HEADLINE_2 = ["Follow", "along", "our", "journey,", "to", "learn", "earn", "and", "grow"]

const SEQ4_HEADLINE_1 = ['But', 'how', 'do', 'you', 'analyse', 'what', 'you', 'have', 'written?']
const SEQ4_HEADLINE_2 = ['Introducing', 'Pulse']
const SEQ5_HEADLINE   = ['See', 'your', 'scripts', 'from', 'multiple', 'expert', 'lenses']
const SEQ5_CARDS_ROW1 = [
  { title: 'DIRECTOR' },
  { title: 'PRODUCER' },
  { title: 'ACTOR' },
  { title: 'STUDIO' },
  { title: 'WRITER' },
]
const SEQ5_CARDS_ROW2 = [
  { title: 'FINANCIER' },
  { title: 'THEATRICAL' },
  { title: 'OTT' },
  { title: 'INVESTOR' },
]
const SEQ3_CARDS = [
  { num: '01', title: 'FREE AI MENTOR',    desc: 'Your mentor simply suggest you things, you as a writer still has full control of your story.' },
  { num: '02', title: 'OWN YOUR STORY',    desc: 'You bring your creativity, we refine it and connect you with the right people in the industry' },
  { num: '03', title: 'ACCESS TO STUDIOS', desc: 'You bring your creativity, we refine it and connect you with the right people in the industry' },
  { num: '04', title: 'FUNDING SUPPORT',   desc: 'You bring your creativity, we refine it and connect you with the right people in the industry' },
]

// ── Icons ─────────────────────────────────────────────────────────────────────
function BrainIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M36 5.5L36.9 8L39.5 9L36.9 10L36 12.5L35.1 10L32.5 9L35.1 8L36 5.5Z" fill="#E86459"/>
      <path d="M22 13C22 13 19.5 12.5 17.5 14C15.5 15.5 15 17.5 15.5 19.5C14 20 12.5 21.5 13 23.5C13.5 25.5 15 26.5 16 26.5C16 28.5 17.5 30.5 19.5 31C20.5 31.3 21.5 31 22 30.5V13Z"
        stroke="#E86459" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M22 13C22 13 24.5 12.5 26.5 14C28.5 15.5 29 17.5 28.5 19.5C30 20 31.5 21.5 31 23.5C30.5 25.5 29 26.5 28 26.5C28 28.5 26.5 30.5 24.5 31C23.5 31.3 22.5 31 22 30.5V13Z"
        stroke="#E86459" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M19.5 31C19.5 32.5 20.5 33.5 22 33.5C23.5 33.5 24.5 32.5 24.5 31"
        stroke="#E86459" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M15 22.5C16.5 23.5 16.5 25.5 15 26.5" stroke="#E86459" strokeWidth="1" strokeLinecap="round"/>
      <path d="M29 22.5C27.5 23.5 27.5 25.5 29 26.5" stroke="#E86459" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}

function RocketIcon() {
  return (
    <svg width="56" height="64" viewBox="0 0 56 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.seq6Icon} aria-hidden="true">
      <path d="M49.7203 0.0190843C54.1324 -0.218829 55.5445 1.76819 55.7576 5.95347C56.3313 17.2147 51.3969 26.9562 44.0778 35.1891C44.3468 35.7914 44.6075 36.3632 44.8142 36.9928C47.4554 45.0334 42.8067 54.2361 36.0104 58.6712C34.4471 59.6914 32.1475 60.6223 30.5939 59.078C29.4309 57.9215 29.882 56.5805 30.1839 55.2021C30.2962 54.6669 30.3808 54.126 30.4376 53.5815C30.6507 51.66 30.4071 48.7927 29.3551 47.1171C28.5143 48.2921 27.5824 49.1686 26.0378 49.1459C24.4048 49.1219 23.5664 48.0407 22.6777 46.8356C22.3131 46.341 21.8259 45.7873 21.3951 45.3403C19.9519 43.8653 18.32 42.6196 16.4458 41.7191C15.028 41.0378 13.1888 40.6153 12.7616 38.814C12.4825 37.6371 12.9043 36.8023 13.5006 35.8145C10.8571 35.454 8.43196 35.9573 5.97683 36.9373C4.78528 37.4129 3.74395 38.3087 2.45495 38.1867C1.71061 38.1165 1.17659 37.7975 0.706959 37.2465C0.0557587 36.482 -0.0884594 35.246 0.0456819 34.2706C0.614742 30.1338 4.00923 25.8962 7.11833 23.3332C10.3271 20.688 14.3754 19.0322 18.5218 18.9077C19.4594 18.8795 20.3245 18.9542 21.2493 19.0479C21.4211 18.8388 21.6997 18.3947 21.8685 18.1454C22.2368 17.5961 22.6166 17.0546 23.0078 16.5213C24.3348 14.723 25.7641 13.0025 27.2884 11.3681C29.007 9.53299 31.0395 7.65765 33.0678 6.16023C37.5982 2.81511 44.0297 0.203841 49.7203 0.0190843ZM16.1166 37.8932C16.8839 38.2676 17.6102 38.5787 18.3735 38.9808C20.4213 40.0597 22.038 41.292 23.6753 42.9099C24.1869 43.4095 24.6674 43.9402 25.114 44.4986C25.3788 44.8244 25.7462 45.307 26.0256 45.601C26.2608 45.8478 27.1179 44.481 27.2413 44.3044C28.1565 43.1558 28.9571 43.036 30.219 42.2955C31.1023 41.7723 31.9677 41.2195 32.8131 40.6375C39.8081 35.7877 45.8801 28.7177 49.431 20.9679C50.0837 19.5432 50.5759 18.0074 51.0275 16.509C51.0622 16.3846 51.3178 15.568 51.1551 15.5118C50.6541 15.3393 50.0157 15.4333 49.4971 15.3318C45.3924 14.5286 41.5577 11.5678 39.5058 7.94932C39.3163 7.61475 39.112 6.94534 38.8619 6.69744C37.3717 7.3859 35.2065 8.89099 33.9331 9.91212C27.471 15.0927 21.7969 23.1996 18.9429 30.9624C18.6118 31.868 18.3211 32.7879 18.0716 33.7192C17.8966 34.3945 17.7948 35.1905 17.5177 35.815C17.2071 36.5148 16.4823 37.259 16.1166 37.8932ZM49.5854 3.53075C47.4244 3.70409 45.2921 4.13734 43.2347 4.82104C42.8635 4.94367 42.2002 5.15972 41.8799 5.34443C42.6856 7.29807 44.5743 9.34292 46.3742 10.4387C47.852 11.3663 49.7291 12.3224 51.5217 12.1347C52.0029 12.0594 52.0537 11.6839 52.0893 11.2905C52.3005 8.94669 52.4642 6.49424 51.989 4.17478C51.7999 3.25174 50.2972 3.48878 49.5854 3.53075ZM32.227 45.0948C32.4701 45.6486 32.7872 46.2158 32.9975 46.7668C34.0038 49.3997 34.1919 52.7255 33.5254 55.4772C33.4635 55.7471 33.4001 56.0596 33.3294 56.3235C34.1018 55.9875 34.7106 55.5225 35.3591 54.9932C39.8151 51.3572 42.9518 45.3833 41.9085 39.5369C41.8512 39.2175 41.6723 38.1691 41.4038 37.9866C40.6947 38.6013 40.0305 39.303 39.3057 39.9307C37.1271 41.8194 34.7369 43.6656 32.227 45.0948ZM4.42806 34.0317C6.90773 32.8509 9.93691 32.267 12.6822 32.3572C13.3639 32.3795 14.1043 32.5004 14.7853 32.5935C15.0729 31.8186 15.2868 30.9209 15.5693 30.1049C16.2201 28.2841 16.9865 26.5066 17.8641 24.7835C18.0479 24.4307 19.0376 22.7031 19.0041 22.4841C18.7927 22.3066 18.2948 22.3623 18.0219 22.3865C17.9822 22.39 17.9425 22.394 17.9029 22.3983C11.7828 22.8417 6.01053 27.5905 3.76544 33.2431C3.6069 33.642 3.49799 34.1181 3.40971 34.5387C3.74668 34.3719 4.09562 34.205 4.42806 34.0317Z" fill="white"/>
      <path d="M36.8693 14.8252C40.5995 14.9333 43.5375 18.0414 43.4363 21.7717C43.3346 25.502 40.2316 28.4456 36.5009 28.3505C32.7614 28.2551 29.8091 25.1428 29.9108 21.4033C30.0124 17.6638 33.1302 14.7168 36.8693 14.8252ZM36.7676 24.9504C37.8594 24.7449 38.7455 24.2383 39.3903 23.3087C39.9385 22.5211 40.1452 21.5454 39.963 20.6033C39.6538 18.9729 38.2181 18.0063 36.5901 18.2261C33.5865 18.7214 31.9737 22.35 34.5683 24.4408C35.1863 24.9389 35.9989 24.9753 36.7676 24.9504Z" fill="white"/>
      <path d="M15.8234 46.7492C16.1987 46.6961 16.4795 46.7012 16.8362 46.856C17.2485 47.0349 17.5681 47.3765 17.7191 47.7995C18.2085 49.1621 16.9252 49.9539 16.0931 50.767C15.426 51.4206 14.7825 52.0983 14.1639 52.7985C11.678 55.6187 9.31406 58.8779 7.8973 62.3784C7.54873 63.2396 7.4358 63.6408 6.47564 63.9648C6.0392 64.0365 5.60336 64.0083 5.21679 63.7725C4.8384 63.54 4.57044 63.1642 4.47393 62.7306C4.17158 61.3684 6.6224 57.3141 7.42651 56.0818C8.15093 54.9831 8.91908 53.9144 9.72915 52.8776C11.037 51.2195 12.4441 49.6419 13.9426 48.154C14.473 47.6284 15.0778 46.9064 15.8234 46.7492Z" fill="white"/>
      <path d="M11.6699 42.7226C12.4555 42.5747 13.2581 43.1461 13.4626 43.906C13.6324 44.5466 13.429 45.2284 12.9357 45.6713C12.5591 46.011 11.8389 46.1705 11.3756 46.403C9.05337 47.5674 7.15302 49.542 6.16319 51.9517C5.92513 52.5313 5.86745 53.1664 5.3949 53.6227C5.10642 53.9014 4.83439 53.9883 4.46437 54.0766C4.02959 54.1066 3.58529 54.0313 3.23228 53.7752C1.59554 52.5886 3.69637 49.3188 4.41057 48.2089C5.87933 45.9269 8.98838 43.2436 11.6699 42.7226Z" fill="white"/>
      <path d="M21.1077 49.8906C21.4211 49.892 21.8507 49.9988 22.0994 50.1841C22.9637 50.829 22.7896 51.8547 22.5859 52.7366C22.1823 54.4982 21.4315 56.1618 20.3771 57.6299C19.2952 59.1118 17.2436 61.1641 15.3654 61.4563C14.9184 61.4479 14.6319 61.4022 14.2616 61.1258C13.9015 60.86 13.6655 60.4588 13.6082 60.0145C13.5178 59.3082 13.9255 58.528 14.5589 58.258C16.9363 57.2462 18.5047 54.8953 19.2008 52.4727C19.5591 51.2256 19.3975 50.0727 21.1077 49.8906Z" fill="white"/>
    </svg>
  )
}

function EyeStarIcon() {
  return (
    <svg width="108" height="64" viewBox="0 0 108 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.seq4Icon} aria-hidden="true">
      <path d="M52.5431 0.0516547C53.576 -0.071381 55.9161 0.0576557 57.0047 0.106613C65.4703 0.428306 73.7344 2.78665 81.0958 6.98178C90.0071 12.0791 97.4655 19.1191 104.192 26.8129C106.996 30.0204 109.987 33.0095 106.28 37.0074C95.9842 48.1113 83.6082 58.5836 68.6341 62.429C66.0549 63.0909 56.4707 64.8349 54.302 63.5248C53.7226 63.1784 53.3094 62.61 53.1594 61.9515C52.9863 61.203 53.1234 60.4159 53.5391 59.7703C53.8726 59.2507 54.3835 58.8717 54.9766 58.7028C55.5938 58.5245 58.3899 58.5296 59.248 58.4773C61.2752 58.347 63.2922 58.0761 65.2817 57.6671C77.5445 55.1359 87.6876 47.6501 96.622 39.2154C97.972 37.9473 99.2853 36.6408 100.561 35.298C101.095 34.7413 101.619 34.225 102.081 33.6063C102.507 33.034 101.961 32.4279 101.591 31.9814C100.905 31.152 100.179 30.3658 99.4815 29.548C92.9352 22.1156 85.6038 15.4977 76.8408 10.7931C73.2055 8.91486 69.3387 7.52288 65.3408 6.65297C52.2405 3.73681 38.5182 6.13811 27.1856 13.3301C19.7002 18.108 13.2784 24.3662 7.47236 31.045C6.99371 31.5955 6.03787 32.587 5.887 33.2686C6.03975 33.8735 7.53125 35.282 8.05413 35.8135C12.9336 40.7739 18.6347 45.7458 24.5635 49.4212C26.0796 50.3655 27.6263 51.2599 29.2008 52.1032C30.8521 52.9816 33.5289 53.6974 33.6929 55.7851C33.7445 56.4787 33.5142 57.1629 33.054 57.6851C31.8714 59.0398 30.4973 58.7397 29.0345 58.0495C22.3626 54.9013 16.3289 50.5744 10.7759 45.7389C8.22668 43.5176 5.77325 41.1885 3.42243 38.7579C0.941746 36.1832 -1.62877 33.5807 1.31719 30.0296C11.5372 17.7102 24.0554 5.9181 39.9747 1.83683C44.2939 0.729593 48.1138 0.273548 52.5431 0.0516547Z" fill="white"/>
      <path d="M51.1281 11.0161C52.8479 10.6373 54.654 11.4856 54.7971 13.3867C54.8862 14.4647 54.3188 15.4907 53.3596 15.9892C52.6053 16.3768 50.944 16.4394 50.0195 16.594C46.2126 17.2335 42.7395 19.1578 40.1782 22.0467C37.2019 25.4316 35.6782 29.853 35.9373 34.3533C36.2298 38.6934 38.512 43.1596 41.7844 46.0144C45.3942 49.1895 50.1231 50.7896 54.9188 50.4587C59.6642 50.1524 64.0898 47.9587 67.2082 44.3673C70.1407 41.0051 71.6622 36.6402 71.4564 32.1831C71.3836 30.8524 71.117 29.6605 70.949 28.333C70.661 25.8697 73.5822 24.4339 75.3729 26.0218C76.5772 27.0897 76.747 30.2117 76.8181 31.7286C77.2681 37.1166 75.2272 42.9624 71.8585 47.1443C68.0311 51.9689 62.4423 55.073 56.3246 55.7723C50.1009 56.4239 44.0512 54.7531 39.1737 50.7929C34.3715 46.9715 31.2925 41.3912 30.6197 35.2902C30.073 29.4707 31.8472 23.6709 35.5558 19.1536C39.5666 14.2304 44.8727 11.663 51.1281 11.0161Z" fill="white"/>
      <path d="M53.1768 20.773C57.125 20.6742 56.2138 25.3043 58.1476 26.8916C59.3794 27.9028 67.6375 26.2008 65.1825 31.7344C64.7394 32.7339 61.1812 34.8492 61.0312 35.6411C60.5238 38.3086 63.9765 42.3031 59.8251 43.7652C58.3714 44.2558 55.1929 41.8374 53.9029 41.0257C51.6505 40.7633 49.1523 45.2146 46.3439 43.4048C43.5873 41.8263 46.3797 37.8836 46.1185 35.8859C45.9545 34.6324 41.8082 32.7124 41.548 30.9563C40.8807 26.6931 45.7941 27.6381 48.4308 27.1145C49.7495 26.8526 50.2667 23.8017 50.8878 22.6826C51.5671 21.4587 51.7811 21.0969 53.1768 20.773Z" fill="white"/>
      <path d="M74.1284 14.9473C75.5085 15.0383 76.4865 15.634 76.8311 17.0365C76.9949 17.689 76.8817 18.3799 76.52 18.9467C75.8959 19.9441 71.3812 22.6629 70.2497 22.913C68.8448 22.9109 67.583 22.2811 67.3121 20.7683C66.9581 18.7862 68.8851 17.7268 70.3303 16.8785C71.5183 16.1808 72.733 15.1372 74.1284 14.9473Z" fill="white"/>
      <path d="M64.4658 9.18823C65.7301 9.01727 66.8899 9.63305 67.2936 10.8721C67.4239 11.2722 67.4642 11.6964 67.4119 12.1142C67.2936 13.0887 66.1973 15.7435 65.7644 16.7425C65.4207 17.5349 64.6964 18.0756 63.8563 18.341C62.3751 18.6185 61.1348 17.9479 60.7816 16.4383C60.6916 16.0511 60.6822 15.6495 60.7525 15.2584C60.9205 14.2982 62.0811 11.4607 62.5783 10.4946C62.9623 9.7506 63.6566 9.37583 64.4658 9.18823Z" fill="white"/>
    </svg>
  )
}

function FeatherIcon() {
  return (
    <svg width="59" height="64" viewBox="0 0 59 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.seq2Icon} aria-hidden="true">
      <path d="M53.031 0.0156715C57.4046 -0.461162 57.9354 10.0813 57.4686 12.8215C57.4014 13.2193 57.1329 15.5521 57.2213 15.7559C57.7427 15.7959 58.0246 15.8811 58.3872 16.2989C59.1147 17.1393 59.027 19.4756 58.9496 20.5526C58.6328 24.9714 57.2798 29.6421 53.7957 32.6095C50.1061 35.751 45.4925 37.3961 40.7619 38.1541C39.3662 38.4245 37.9745 38.5621 36.559 38.5368C35.7352 38.5221 34.5377 37.8013 34.8039 36.9149C35.4879 34.6348 39.5376 34.0437 41.5092 33.55C42.5297 33.2952 43.5407 33.0044 44.5407 32.6784C46.6299 31.9858 48.5904 31.1988 50.4166 29.9695C53.6393 27.8 54.8517 24.6091 55.5673 20.9343C55.7316 20.087 55.7838 19.2774 55.9362 18.4426C53.7167 22.01 51.4537 24.3897 47.5438 25.9949C46.6963 26.3245 44.5557 27.0253 44.2887 25.5508C44.1916 25.0139 44.2848 24.636 44.7587 24.3103C45.6039 23.7292 46.5801 23.3353 47.4245 22.7448C51.8162 19.8264 54.3067 14.2392 54.1187 9.02985C54.046 7.00305 53.881 5.29119 52.9457 3.4149C46.1039 5.72046 35.9311 11.2212 34.89 19.1741C34.7802 19.8863 34.7502 20.5932 34.7486 21.3123C34.7478 22.0643 34.9966 22.8361 34.5085 23.4865C34.2557 23.8214 33.8782 24.04 33.4619 24.0926C33.0371 24.1453 32.61 24.0171 32.2847 23.7391C31.4777 23.0554 31.2805 21.6085 31.2131 20.607C30.9538 16.7597 31.9946 13.4947 34.5827 10.5996C38.3078 6.43353 43.4033 3.45219 48.5264 1.31106C49.9253 0.726774 51.5279 0.11973 53.031 0.0156715Z" fill="white"/>
      <path d="M48.5264 9.30604C48.5833 9.30524 48.592 9.30374 48.6567 9.31085C49.0169 9.35028 49.3661 9.44004 49.6006 9.73949C49.8139 10.0133 49.9134 10.4616 49.8692 10.8069C49.7539 11.6972 45.5304 17.5552 44.6576 18.818C39.7936 25.8606 35.108 33.1399 29.6167 39.7164C25.1175 45.1052 19.9955 49.9583 14.8512 54.7205C11.9532 57.4032 9.07092 60.2509 5.9408 62.6563C4.7443 63.576 5.36252 63.1346 3.26476 63.5912C2.31691 63.5912 0.393087 64.5109 0.105257 63.5912C-0.357057 62.1539 0.78055 59.5498 2.01647 58.6938C3.69218 57.5332 5.44602 56.4607 7.14283 55.3232C9.56506 53.6684 11.861 51.8357 14.0116 49.8404C22.7574 41.7705 31.1331 31.3225 38.3307 21.8533L43.7058 14.7201C44.9317 13.0786 46.2271 11.2984 47.6275 9.79582C47.9111 9.49147 48.1362 9.41302 48.5264 9.30604Z" fill="white"/>
      <path d="M54.193 33.9652C55.3541 33.9467 56.0089 34.9357 55.5642 35.9683C53.6456 40.4214 49.2223 44.8924 44.8598 46.9525C45.2579 47.0014 45.5746 47.0231 45.8535 47.3374C46.6512 49.3969 38.7027 52.3774 37.2683 52.8069C36.5977 53.0087 35.9232 53.1956 35.2439 53.3675C34.8039 53.4748 34.2968 53.5212 33.9027 53.6957C33.8758 53.9148 33.8182 54.4939 33.7163 54.6296C32.8338 55.803 30.6173 56.786 29.1812 57.0772C25.6566 57.774 21.3506 57.7617 18.0414 56.2404C17.3587 55.9265 16.9743 55.1107 17.4612 54.4416C18.2093 53.4133 19.2714 53.5646 20.3694 53.72C23.0687 54.102 25.9129 54.1636 28.601 53.6813L28.5931 53.6424L28.0736 53.5903C26.52 53.5658 23.3766 53.3516 22.4196 51.8882C21.8391 51.0003 22.7349 50.1371 23.6755 50.2175C29.5885 50.7227 34.6151 49.7373 39.9073 47.12C37.8576 47.3201 28.8315 47.9311 27.8694 45.8678C27.7235 45.5546 27.7208 45.1935 27.8621 44.8781C28.5167 43.4037 32.8627 43.548 34.4169 43.4172C36.3134 43.2415 38.1956 42.9307 40.0479 42.4872C44.5028 41.3995 47.7989 39.6087 51.2151 36.5358C52.1748 35.6731 53.0508 34.4516 54.193 33.9652Z" fill="white"/>
      <path d="M28.9438 14.7704C30.4884 14.8619 30.0843 16.2843 29.8664 17.3252C29.2411 20.3121 29.4157 23.6767 30.2329 26.6103C30.4498 27.3889 30.875 28.5204 30.297 29.2071C29.7997 29.7977 28.9294 29.5199 28.4386 29.0754C26.9323 27.5136 26.4995 24.6144 26.3418 22.5718C24.3906 26.047 23.164 28.7572 22.8229 32.7434C22.7743 33.8149 23.1127 37.1986 22.6782 37.9286C22.5201 38.1943 22.2721 38.4269 21.9624 38.493C21.6137 38.5675 21.2261 38.4719 20.9342 38.2739C20.1365 37.7329 19.8797 36.4966 19.7063 35.6098C18.6445 30.184 20.5237 24.442 23.5564 19.9665C24.6138 18.406 27.0169 15.1434 28.9438 14.7704Z" fill="white"/>
      <path d="M17.3233 28.2664C18.5833 28.499 18.4337 29.3848 18.2292 30.3587C17.4761 33.945 17.8978 37.445 19.2376 40.8308C19.3728 41.1724 19.4225 41.8004 19.1945 42.1423C18.7823 42.7605 17.9515 42.6854 17.3886 42.3C16.168 41.24 15.6366 39.001 15.3474 37.474C14.4016 39.872 13.9003 42.4223 13.8679 45C13.8667 45.9568 14.0306 47.3808 13.6318 48.2157C13.4231 48.649 13.0447 48.9768 12.5861 49.1215C11.6993 49.3937 10.9048 48.6729 10.7205 47.8525C9.61356 42.936 11.0438 37.3746 13.3689 33.011C14.0895 31.6587 15.8416 28.6983 17.3233 28.2664Z" fill="white"/>
    </svg>
  )
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const containerRef    = useRef(null)
  const canvasRef       = useRef(null)
  const bitmapsRef      = useRef(new Array(TOTAL_FRAMES).fill(null))
  const rafRef          = useRef(null)
  const currentFrameRef = useRef(0)   // actual rendered position (float)
  const targetFrameRef  = useRef(0)   // scroll-driven target (float)
  const logicalRef      = useRef({ w: 0, h: 0 })  // logical (CSS) canvas size

  const [containerHeight, setContainerHeight] = useState(TOTAL_FRAMES * PX_PER_FRAME + 800)
  const [seq2Active, setSeq2Active] = useState(false)
  const [seq3Active, setSeq3Active] = useState(false)
  const [seq4T1Active, setSeq4T1Active] = useState(false)
  const [seq4T2Active, setSeq4T2Active] = useState(false)
  const [seq5Active, setSeq5Active] = useState(false)
  const [seq7T1Active, setSeq7T1Active] = useState(false)
  const [seq7T2Active, setSeq7T2Active] = useState(false)
  const [seq6T1Active, setSeq6T1Active] = useState(false)
  const [seq6T2Active, setSeq6T2Active] = useState(false)

  // ── Cinematic frame renderer: base + blended next + subtle temporal blur ───
  const drawBlendedFrame = useCallback((frameFloat) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const bitmaps = bitmapsRef.current
    const { w, h } = logicalRef.current
    if (!w || !h) return

    const base  = Math.max(0, Math.min(TOTAL_FRAMES - 2, Math.floor(frameFloat)))
    const next  = base + 1
    const alpha = frameFloat - base  // blend weight for next frame [0, 1)

    const bm0 = bitmaps[base]
    if (!bm0) return

    const ctx   = canvas.getContext('2d', { alpha: false })
    const scale = Math.max(w / bm0.width, h / bm0.height)
    const dw    = bm0.width  * scale
    const dh    = bm0.height * scale
    const dx    = (w - dw) / 2
    const dy    = (h - dh) / 2

    // Subtle 0.3px blur softens hard frame transitions without noticeable loss
    ctx.filter    = 'blur(0.3px)'
    ctx.globalAlpha = 1
    ctx.drawImage(bm0, dx, dy, dw, dh)

    // Fractional blend: layers next frame proportional to sub-frame position
    const bm1 = bitmaps[next]
    if (bm1 && alpha > 0.005) {
      ctx.globalAlpha = alpha
      ctx.drawImage(bm1, dx, dy, dw, dh)
    }

    ctx.globalAlpha = 1
    ctx.filter      = 'none'
  }, [])

  // ── Canvas setup + retina DPR ─────────────────────────────────────────────
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = window.devicePixelRatio || 1
      // Read actual CSS-rendered size (CSS inset:0 handles display sizing)
      const w   = canvas.offsetWidth
      const h   = canvas.offsetHeight
      if (!w || !h) return

      // Physical pixel buffer matches the CSS-rendered size × DPR
      canvas.width  = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      // Idempotent transform: always sets exact DPR scale (no accumulation)
      const ctx = canvas.getContext('2d', { alpha: false })
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      logicalRef.current = { w, h }
      setContainerHeight(TOTAL_FRAMES * PX_PER_FRAME + h)
      drawBlendedFrame(currentFrameRef.current)

      // Tell GSAP to recalculate scroll positions after layout change
      ScrollTrigger.refresh()
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [drawBlendedFrame])

  // ── Preload all frames as ImageBitmap (GPU-resident, zero decode stutter) ──
  useEffect(() => {
    const bitmaps = bitmapsRef.current
    let cancelled = false

    const loadBitmap = async (idx) => {
      try {
        const resp = await fetch(getFramePath(idx))
        const blob = await resp.blob()
        const bm   = await createImageBitmap(blob)
        if (!cancelled) {
          bitmaps[idx] = bm
          if (idx === 0) drawBlendedFrame(0)
        } else {
          bm.close()
        }
      } catch (_) { /* skip missing frames gracefully */ }
    }

    const bootstrap = async () => {
      // First 10 frames immediately — visible above the fold
      await Promise.all(
        Array.from({ length: Math.min(10, TOTAL_FRAMES) }, (_, i) => loadBitmap(i))
      )
      // Rest in chunks to avoid saturating fetch concurrency
      const CHUNK = 25
      for (let i = 10; i < TOTAL_FRAMES && !cancelled; i += CHUNK) {
        await Promise.all(
          Array.from({ length: Math.min(CHUNK, TOTAL_FRAMES - i) }, (_, j) => loadBitmap(i + j))
        )
      }
    }
    bootstrap()

    return () => {
      cancelled = true
      bitmaps.forEach(bm => bm?.close?.())
      bitmapsRef.current = new Array(TOTAL_FRAMES).fill(null)
    }
  }, [drawBlendedFrame])

  // ── GSAP ScrollTrigger → raw scroll progress → targetFrame ───────────────
  useEffect(() => {
    if (!containerRef.current) return

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start:   'top top',
      end:     'bottom bottom',
      onUpdate: (self) => {
        // Map normalised [0,1] scroll progress to frame index
        targetFrameRef.current = self.progress * (TOTAL_FRAMES - 1)
      },
    })

    return () => trigger.kill()
  }, [])

  // ── rAF loop: time-compensated lerp + frame blending ─────────────────────
  useEffect(() => {
    let lastTs = 0

    const tick = (ts) => {
      // dt = normalised elapsed time (1.0 = one 60fps frame, capped at 3)
      const dt = lastTs ? Math.min((ts - lastTs) / 16.667, 3) : 1
      lastTs   = ts

      const target  = targetFrameRef.current
      const current = currentFrameRef.current
      const diff    = target - current

      if (Math.abs(diff) > 0.005) {
        // Exponential ease-out: feels identical at any frame rate
        const factor = 1 - Math.pow(1 - LERP_FACTOR, dt)
        currentFrameRef.current = current + diff * factor
        drawBlendedFrame(currentFrameRef.current)
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [drawBlendedFrame])

  // ── framer-motion scroll (text overlay motion values only) ────────────────
  const { scrollYProgress } = useScroll({
    target:  containerRef,
    offset: ['start start', 'end end'],
  })

  // Text section active state — driven by the same scroll progress
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setSeq2Active(latest >= SEQ2_TEXT_START - 0.02 && latest <= SEQ2_BLUR_END + 0.01)
    setSeq3Active(latest >= SEQ3_TEXT_START - 0.02 && latest <= SEQ4_T1_IN - 0.01)
    setSeq4T1Active(latest >= SEQ4_T1_IN - 0.02 && latest <= SEQ4_T1_OUT + 0.01)
    setSeq4T2Active(latest >= SEQ4_T2_IN - 0.02 && latest <= SEQ4_T2_OUT + 0.01)
    setSeq5Active(latest >= SEQ5_TEXT_START - 0.02 && latest <= SEQ6_T1_IN - 0.01)
    setSeq6T1Active(latest >= SEQ6_T1_IN - 0.02 && latest <= SEQ6_T1_OUT + 0.01)
    setSeq6T2Active(latest >= SEQ6_T2_IN - 0.02 && latest <= SEQ7_T1_IN - 0.01)
    setSeq7T1Active(latest >= SEQ7_T1_IN - 0.02 && latest <= SEQ7_T1_OUT + 0.01)
    setSeq7T2Active(latest >= SEQ7_T2_IN - 0.02 && latest <= 0.999)
  })

  // ── Scroll-linked motion values for text overlays ─────────────────────────
  const heroOpacity  = useTransform(scrollYProgress, [0, HERO_SHOW_END, HERO_FADE_END], [1, 1, 0])
  const heroBlurRaw  = useTransform(scrollYProgress, [HERO_SHOW_END, HERO_FADE_END], [0, 14])
  const heroFilter   = useTransform(heroBlurRaw,  (v) => `blur(${v}px)`)
  const heroVisibility = useTransform(heroOpacity, (v) => v < 0.01 ? 'hidden' : 'visible')

  const skyOpacity    = useTransform(scrollYProgress, [SKY_TEXT_IN, SKY_TEXT_FULL, SKY_TEXT_FADE, SKY_TEXT_OUT], [0, 1, 1, 0])
  const skyBlurRaw    = useTransform(scrollYProgress, [SKY_TEXT_FADE, SKY_TEXT_OUT], [0, 14])
  const skyFilter     = useTransform(skyBlurRaw,   (v) => `blur(${v}px)`)
  const skyVisibility = useTransform(skyOpacity,   (v) => v < 0.01 ? 'hidden' : 'visible')

  const seq2ExitOpacity    = useTransform(scrollYProgress, [SEQ2_BLUR_START, SEQ2_BLUR_END], [1, 0])
  const seq2ExitBlurRaw    = useTransform(scrollYProgress, [SEQ2_BLUR_START, SEQ2_BLUR_END], [0, 14])
  const seq2ExitFilter     = useTransform(seq2ExitBlurRaw, (v) => `blur(${v}px)`)
  const seq2ExitVisibility = useTransform(seq2ExitOpacity, (v) => v < 0.01 ? 'hidden' : 'visible')

  const seq3Opacity    = useTransform(scrollYProgress, [SEQ3_TEXT_START, SEQ3_TEXT_END, SEQ3_BLUR_START, SEQ3_BLUR_END], [0, 1, 1, 0])
  const seq3BlurRaw    = useTransform(scrollYProgress, [SEQ3_BLUR_START, SEQ3_BLUR_END], [0, 14])
  const seq3Filter     = useTransform(seq3BlurRaw,  (v) => `blur(${v}px)`)
  const seq3Visibility = useTransform(seq3Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 4 — first text panel (fade in at frame 40, blur out at frame 100)
  const seq4T1Opacity    = useTransform(scrollYProgress, [SEQ4_T1_IN, SEQ4_T1_FULL, SEQ4_T1_FADE, SEQ4_T1_OUT], [0, 1, 1, 0])
  const seq4T1BlurRaw    = useTransform(scrollYProgress, [SEQ4_T1_FADE, SEQ4_T1_OUT], [0, 14])
  const seq4T1Filter     = useTransform(seq4T1BlurRaw,  (v) => `blur(${v}px)`)
  const seq4T1Visibility = useTransform(seq4T1Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 4 — second text panel (fade in at frame 80, blur out at frames 108–118)
  const seq4T2Opacity    = useTransform(scrollYProgress, [SEQ4_T2_IN, SEQ4_T2_FULL, SEQ4_T2_FADE, SEQ4_T2_OUT], [0, 1, 1, 0])
  const seq4T2BlurRaw    = useTransform(scrollYProgress, [SEQ4_T2_FADE, SEQ4_T2_OUT], [0, 14])
  const seq4T2Filter     = useTransform(seq4T2BlurRaw,  (v) => `blur(${v}px)`)
  const seq4T2Visibility = useTransform(seq4T2Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 5 — expert lenses (fade in at frame 10, blur out before end)
  const seq5Opacity    = useTransform(scrollYProgress, [SEQ5_TEXT_START, SEQ5_TEXT_FULL, SEQ5_BLUR_START, SEQ5_BLUR_END], [0, 1, 1, 0])
  const seq5BlurRaw    = useTransform(scrollYProgress, [SEQ5_BLUR_START, SEQ5_BLUR_END], [0, 14])
  const seq5Filter     = useTransform(seq5BlurRaw,  (v) => `blur(${v}px)`)
  const seq5Visibility = useTransform(seq5Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 6 — first panel: dark text "Perfect, your script is final…"
  const seq6T1Opacity    = useTransform(scrollYProgress, [SEQ6_T1_IN, SEQ6_T1_FULL, SEQ6_T1_FADE, SEQ6_T1_OUT], [0, 1, 1, 0])
  const seq6T1BlurRaw    = useTransform(scrollYProgress, [SEQ6_T1_FADE, SEQ6_T1_OUT], [0, 14])
  const seq6T1Filter     = useTransform(seq6T1BlurRaw,  (v) => `blur(${v}px)`)
  const seq6T1Visibility = useTransform(seq6T1Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 6 — second panel: "Introducing Launchpad"
  const seq6T2Opacity    = useTransform(scrollYProgress, [SEQ6_T2_IN, SEQ6_T2_FULL, SEQ6_T2_FADE, SEQ6_T2_OUT], [0, 1, 1, 0])
  const seq6T2BlurRaw    = useTransform(scrollYProgress, [SEQ6_T2_FADE, SEQ6_T2_OUT], [0, 14])
  const seq6T2Filter     = useTransform(seq6T2BlurRaw,  (v) => `blur(${v}px)`)
  const seq6T2Visibility = useTransform(seq6T2Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  // Seq 7 — stats panel (frame 25→70) + finale (frame 80→end)
  const seq7T1Opacity    = useTransform(scrollYProgress, [SEQ7_T1_IN, SEQ7_T1_FULL, SEQ7_T1_FADE, SEQ7_T1_OUT], [0, 1, 1, 0])
  const seq7T1BlurRaw    = useTransform(scrollYProgress, [SEQ7_T1_FADE, SEQ7_T1_OUT], [0, 14])
  const seq7T1Filter     = useTransform(seq7T1BlurRaw,  (v) => `blur(${v}px)`)
  const seq7T1Visibility = useTransform(seq7T1Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  const seq7T2Opacity    = useTransform(scrollYProgress, [SEQ7_T2_IN, SEQ7_T2_FULL, SEQ7_T2_FADE, SEQ7_T2_OUT], [0, 1, 1, 0])
  const seq7T2BlurRaw    = useTransform(scrollYProgress, [SEQ7_T2_FADE, SEQ7_T2_OUT], [0, 14])
  const seq7T2Filter     = useTransform(seq7T2BlurRaw,  (v) => `blur(${v}px)`)
  const seq7T2Visibility = useTransform(seq7T2Opacity,  (v) => v < 0.01 ? 'hidden' : 'visible')

  const scrimOpacity = useTransform(
    scrollYProgress,
    [0, HERO_SHOW_END, HERO_FADE_END, SEQ2_TEXT_START],
    [1, 0.9, 0.2, 0],
  )

  // Scroll indicator — visible at start, fades out as user scrolls past frame ~20
  const scrollIndicatorOpacity    = useTransform(scrollYProgress, [0, 15 / TOTAL_FRAMES, 25 / TOTAL_FRAMES], [1, 1, 0])
  const scrollIndicatorVisibility = useTransform(scrollIndicatorOpacity, (v) => v < 0.01 ? 'hidden' : 'visible')

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <section
      ref={containerRef}
      className={styles.driver}
      style={{ height: containerHeight }}
    >
      <div className={styles.stickyFrame}>

        {/* Canvas — sized + scaled via JS; CSS only positions it */}
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

        {/* Scrim */}
        <motion.div className={styles.scrim} style={{ opacity: scrimOpacity }} aria-hidden="true" />

        {/* ── Hero text (Sequence 1) ─────────────────────────────────── */}
        <motion.div
          className={styles.heroContent}
          style={{ opacity: heroOpacity, filter: heroFilter, visibility: heroVisibility }}
        >
          <div className={styles.left}>
            <motion.h1
              className={styles.headline}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {HERO_WORDS.map((word, i) => (
                <Fragment key={i}>
                  <motion.span className={styles.word} variants={wordIn}>{word}</motion.span>
                  {' '}
                </Fragment>
              ))}
              <em>
                <motion.span className={styles.word} variants={wordIn}>Mugafi</motion.span>
              </em>
            </motion.h1>

            <motion.hr
              className={styles.divider}
              variants={lineIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: HERO_WORDS.length * 0.10 + 0.35 }}
            />

            <motion.p
              className={styles.subtext}
              initial={{ opacity: 0, filter: 'blur(6px)', y: 4 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 0.75, delay: HERO_WORDS.length * 0.10 + 0.60, ease }}
            >
              Mugafi is a creative entertainment business focused on writers,
              film studios, comics and IP investments
            </motion.p>

            <motion.button
              className={styles.ctaGhost}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: HERO_WORDS.length * 0.10 + 1.0, ease }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Products
            </motion.button>
          </div>
        </motion.div>

        {/* ── Sky text (mid Sequence 1) ───────────────────────────────── */}
        <motion.div
          className={styles.skyContent}
          style={{ opacity: skyOpacity, filter: skyFilter, visibility: skyVisibility }}
        >
          <div className={styles.skyLeft}>
            <h2 className={styles.skyHeadline}>
              We bring a complete suite for writers, studios and investors
            </h2>
            <p className={styles.skySubtext}>
              You bring your creativity, we refine it and connect you with the right people in the industry
            </p>
          </div>
        </motion.div>

        {/* ── Sequence 2 — Introducing Ved ──────────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq2ExitOpacity, filter: seq2ExitFilter, visibility: seq2ExitVisibility }}>
          {seq2Active && (
            <motion.div
              className={styles.seq2Content}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <div className={styles.seq2Left}>
                <motion.div variants={fadeBlurIn}>
                  <FeatherIcon />
                </motion.div>

                <motion.p className={styles.seq2Label} variants={fadeBlurIn}>
                  FOR WRITERS
                </motion.p>

                <motion.h2 className={styles.seq2Headline} variants={staggerContainer}>
                  {SEQ2_HEADLINE_1.map((word, i) => (
                    <Fragment key={i}>
                      {i === 1
                        ? <em><motion.span className={styles.seq2Word} variants={wordIn}>{word}</motion.span></em>
                        : <motion.span className={styles.seq2Word} variants={wordIn}>{word}</motion.span>
                      }
                      {' '}
                    </Fragment>
                  ))}
                </motion.h2>

                <motion.h2 className={styles.seq2Headline} variants={staggerContainer}>
                  {SEQ2_HEADLINE_2.map((word, i) => (
                    <Fragment key={i}>
                      <motion.span className={styles.seq2Word} variants={wordIn}>{word}</motion.span>
                      {' '}
                    </Fragment>
                  ))}
                </motion.h2>

                <motion.p className={styles.seq2Subtext} variants={fadeBlurIn}>
                  An AI-native platform for writers where writers have full
                  control over their piece. AI is just a helping tool.
                  Creativity and control lies with you.
                </motion.p>

                <motion.button
                  className={styles.seq2Cta}
                  variants={slideUpIn}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Get Started →
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 4 — Pulse, first panel ───────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq4T1Opacity, filter: seq4T1Filter, visibility: seq4T1Visibility }}>
          {seq4T1Active && (
            <motion.div
              className={styles.seq4CenterContent}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq4Headline} variants={staggerContainer}>
                {SEQ4_HEADLINE_1.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq4Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>
              <motion.p className={styles.seq4Subtext} variants={fadeBlurIn}>
                A good script stands out from the rest by a mile. Be absolutely sure of what you write
                and compare it with industry grade scripts metrics
              </motion.p>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 4 — Pulse, second panel ──────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq4T2Opacity, filter: seq4T2Filter, visibility: seq4T2Visibility }}>
          {seq4T2Active && (
            <motion.div
              className={styles.seq4CenterContent}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeBlurIn}>
                <EyeStarIcon />
              </motion.div>

              <motion.p className={styles.seq4Label} variants={fadeBlurIn}>
                FOR STUDIOS &amp; WRITERS
              </motion.p>

              <motion.h2 className={styles.seq4Headline} variants={staggerContainer}>
                {SEQ4_HEADLINE_2.map((word, i) => (
                  <Fragment key={i}>
                    {i === 1
                      ? <em><motion.span className={styles.seq4Word} variants={wordIn}>{word}</motion.span></em>
                      : <motion.span className={styles.seq4Word} variants={wordIn}>{word}</motion.span>
                    }
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>
              <motion.p className={styles.seq4Subtext} variants={fadeBlurIn}>
                An AI-driven script analyser that pin-points exact improvements and help you create a better script.
              </motion.p>
              <motion.button
                className={styles.seq4Cta}
                variants={slideUpIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Try Pulse Now →
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 5 — Expert lenses cards ─────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq5Opacity, filter: seq5Filter, visibility: seq5Visibility }}>
          {seq5Active && (
            <motion.div
              className={styles.seq5Content}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq5Headline} variants={staggerContainer}>
                {SEQ5_HEADLINE.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq5Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>

              {/* Desktop: two rows */}
              <div className={styles.seq5DesktopRows}>
                <motion.div className={styles.seq5Row} variants={cardsStagger}>
                  {SEQ5_CARDS_ROW1.map((card) => (
                    <motion.div key={card.title} className={styles.seq5Card} variants={cardIn}>
                      <BrainIcon />
                      <h3 className={styles.seq5CardTitle}>{card.title}</h3>
                    </motion.div>
                  ))}
                </motion.div>
                <motion.div className={`${styles.seq5Row} ${styles.seq5RowCentered}`} variants={cardsStagger}>
                  {SEQ5_CARDS_ROW2.map((card) => (
                    <motion.div key={card.title} className={styles.seq5Card} variants={cardIn}>
                      <BrainIcon />
                      <h3 className={styles.seq5CardTitle}>{card.title}</h3>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Mobile: single scrollable row with all 9 cards */}
              <motion.div className={styles.seq5MobileRow} variants={cardsStagger}>
                {[...SEQ5_CARDS_ROW1, ...SEQ5_CARDS_ROW2].map((card) => (
                  <motion.div key={card.title} className={styles.seq5Card} variants={cardIn}>
                    <BrainIcon />
                    <h3 className={styles.seq5CardTitle}>{card.title}</h3>
                  </motion.div>
                ))}
              </motion.div>

              <motion.button
                className={styles.seq5Cta}
                variants={slideUpIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Try Pulse Now →
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 6 — Launchpad, first panel ───────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq6T1Opacity, filter: seq6T1Filter, visibility: seq6T1Visibility }}>
          {seq6T1Active && (
            <motion.div
              className={styles.seq6T1Content}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq6DarkHeadline} variants={staggerContainer}>
                {SEQ6_HEADLINE_1.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq6Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 6 — Launchpad, second panel ──────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq6T2Opacity, filter: seq6T2Filter, visibility: seq6T2Visibility }}>
          {seq6T2Active && (
            <motion.div
              className={styles.seq4CenterContent}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeBlurIn}>
                <RocketIcon />
              </motion.div>

              <motion.p className={styles.seq4Label} variants={fadeBlurIn}>
                FOR COMMUNITY &amp; CRYPTO INVESTORS
              </motion.p>

              <motion.h2 className={styles.seq4Headline} variants={staggerContainer}>
                {SEQ6_HEADLINE_2.map((word, i) => (
                  <Fragment key={i}>
                    {i === 1
                      ? <em><motion.span className={styles.seq4Word} variants={wordIn}>{word}</motion.span></em>
                      : <motion.span className={styles.seq4Word} variants={wordIn}>{word}</motion.span>
                    }
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>

              <motion.p className={styles.seq4Subtext} variants={fadeBlurIn}>
                Support the visionary creators and participate in the growth of original worlds, stories and franchises.
              </motion.p>

              <motion.button
                className={styles.seq4Cta}
                variants={slideUpIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Try Launchpad Now →
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 7 — Stats panel ──────────────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq7T1Opacity, filter: seq7T1Filter, visibility: seq7T1Visibility }}>
          {seq7T1Active && (
            <motion.div
              className={styles.seq7Content}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq7Headline} variants={staggerContainer}>
                {SEQ7_HEADLINE_1.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq7Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>

              <motion.div className={styles.seq7StatsRow} variants={cardsStagger}>
                {SEQ7_STATS.map((item) => (
                  <motion.div key={item.stat} className={styles.seq7StatCard} variants={cardIn}>
                    <span className={styles.seq7StatNum}>{item.stat}</span>
                    <span className={styles.seq7StatLabel}>{item.label}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.button
                className={styles.seq4Cta}
                style={{ alignSelf: 'center' }}
                variants={slideUpIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Try Launchpad Now →
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* ── Sequence 7 — Finale panel ─────────────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq7T2Opacity, filter: seq7T2Filter, visibility: seq7T2Visibility }}>
          {seq7T2Active && (
            <motion.div
              className={styles.seq4CenterContent}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq7FinaleHeadline} variants={staggerContainer}>
                {SEQ7_HEADLINE_2.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq7Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>
            </motion.div>
          )}
        </motion.div>

        {/* ── Scroll indicator ─────────────────────────────────────────── */}
        <motion.div
          className={styles.scrollIndicator}
          style={{ opacity: scrollIndicatorOpacity, visibility: scrollIndicatorVisibility }}
          aria-hidden="true"
        >
          <div className={styles.scrollPill}>
            <motion.div
              className={styles.scrollBall}
              animate={{ y: [0, 22, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'loop' }}
            />
          </div>
          <motion.span
            className={styles.scrollText}
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Scroll
          </motion.span>
        </motion.div>

        {/* ── Sequence 3 — Ved feature cards ────────────────────────────── */}
        <motion.div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: seq3Opacity, filter: seq3Filter, visibility: seq3Visibility }}>
          {seq3Active && (
            <motion.div
              className={styles.seq3Content}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 className={styles.seq3Headline} variants={staggerContainer}>
                {SEQ3_HEADLINE.map((word, i) => (
                  <Fragment key={i}>
                    <motion.span className={styles.seq3Word} variants={wordIn}>{word}</motion.span>
                    {' '}
                  </Fragment>
                ))}
              </motion.h2>

              <motion.p className={styles.seq3Subtext} variants={fadeBlurIn}>
                and much more...
              </motion.p>

              <motion.div className={styles.cardsRow} variants={cardsStagger}>
                {SEQ3_CARDS.map((card) => (
                  <motion.div key={card.num} className={styles.card} variants={cardIn}>
                    <span className={styles.cardNumber}>{card.num}</span>
                    <BrainIcon />
                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardDesc}>{card.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.button
                className={styles.seq3Cta}
                variants={slideUpIn}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Try Ved Now →
              </motion.button>
            </motion.div>
          )}
        </motion.div>

      </div>
    </section>
  )
}
