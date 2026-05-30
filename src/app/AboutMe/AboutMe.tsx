'use client';

import styles from "./AboutMe.module.css";
import { motion, type Variants, type Easing } from "framer-motion";
import assets from '@/data/assets.json';
import { useEffect, useRef, useState } from "react";

const EASE: Easing = "easeOut";

const HERO_IMG = assets.images.HERO_IMG;
const LAYER1_IMG = assets.images.LAYER1_IMG;
const LAYER2_IMG = assets.images.LAYER2_IMG;
const ELLIPSE_IMG = assets.images.ELLIPSE_IMG;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 1, ease: EASE, delay },
  }),
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: EASE, delay: 0.2 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  show: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

const ABOUT_PARAGRAPHS = ["user@himu:~$ initialize_about_me_module --mode=verbose",
  "> Hi, I'm Himanshu Yadav, a game developer based in Nepal.",
  "> I spend a lot of time making things I probably don't need to make.",
  "> Most of my work lives in Unity, C++, and C#, usually somewhere between gameplay systems, shaders, tools, and visual experiments. I like figuring things out slowly breaking systems apart, rebuilding them, seeing what happens when ideas get pushed a little further than they need to be.",
  "> Outside of development, I read philosophy, astrophysics, and fiction. That curiosity leaks into everything I build. Even on technical work, I'm usually thinking about atmosphere, emotion, or why something feels interesting.",
  "> I like making games, but I think I just like exploring ideas through them.",
  "user@himu:~$ █"]

const CHAR_SPEED_MS = 2;
const PAUSE_BETWEEN_MS = 100;
const INITIAL_DELAY_MS = 250;

interface TypewriterParagraphProps {
  text: string;
  isLast: boolean;
  isActive: boolean;
  onDone: () => void;
}

function TypewriterParagraph({
  text,
  isLast,
  isActive,
  onDone,
}: TypewriterParagraphProps) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(false);

  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isActive) return;

    setShowCursor(true);
    indexRef.current = 0;

    function tick() {
      if (indexRef.current < text.length) {
        const next = indexRef.current + 1;

        setDisplayed(text.slice(0, next));
        indexRef.current = next;

        timerRef.current = setTimeout(tick, CHAR_SPEED_MS);
      } else {
        timerRef.current = setTimeout(() => {
          if (!isLast) setShowCursor(false);
          onDone();
        }, PAUSE_BETWEEN_MS);
      }
    }

    timerRef.current = setTimeout(tick, CHAR_SPEED_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isActive]);

  if (!isActive && displayed === "") return null;

  return (
    <motion.p
      className={
        isLast
          ? "text-white/60 italic mt-2"
          : "mb-[1.2em] text-[#00ff00]"
      }
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {displayed}

      {showCursor && (
        <span
          style={{
            color: "#00ff00",
            marginLeft: "3px",
            verticalAlign: "-1px",
            animation: "tw-blink 0.7s step-end infinite",
          }}
        >
          █
        </span>
      )}
    </motion.p>
  );
}

export default function AboutMe() {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const t = setTimeout(() => setActiveIndex(0), INITIAL_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @keyframes tw-blink {
          0%,100% { opacity:1 }
          50% { opacity:0 }
        }
      `}</style>

      <section
        className={[
          "relative w-full min-h-screen overflow-hidden bg-black text-white bg-black/400 backdrop-blur-md text-gray-400",
          "md:h-screen",
          "pb-[72vw] sm:pb-[56vw] md:pb-0",
        ].join(" ")}
      >


        {/* Background Assets */}
        <motion.img
          src={ELLIPSE_IMG}
          alt=""
          className={styles.bgEllipse}
          variants={fadeIn}
          initial="hidden"
          animate="show"
        />

        <motion.img
          src={LAYER1_IMG}
          alt=""
          className={styles.bgSplatterGold}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          custom={0.15}
        />

        <motion.img
          src={LAYER2_IMG}
          alt=""
          className={styles.bgSplatterBlue}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          custom={0.3}
        />

        {/* Circles */}
        <motion.div
          className={`${styles.circle} ${styles.circleSm}`}
          variants={scaleIn}
          initial="hidden"
          animate="show"
          custom={0.5}
        />

        <motion.div
          className={`${styles.circle} ${styles.circleMd}`}
          variants={scaleIn}
          initial="hidden"
          animate="show"
          custom={0.65}
        />

        <motion.div
          className={`${styles.circle} ${styles.circleLg}`}
          variants={scaleIn}
          initial="hidden"
          animate="show"
          custom={0.8}
        />

        {/* Hero Image */}
        <motion.img
          src={HERO_IMG}
          alt="Himanshu Yadav"
          className={[
            "absolute bottom-0 pointer-events-none object-contain object-bottom z-[2]",
            "md:right-[4%] md:h-[96%]",
            "sm:right-0 sm:h-[54vw]",
            "right-0 h-[70vw]",
          ].join(" ")}
          variants={slideRight}
          initial="hidden"
          animate="show"
        />

        {/* Left Content */}
        <div
          className={[
            "absolute z-[3]",
            "md:left-[8%] md:top-[12%]",
            "sm:left-[6%] sm:top-[10%]",
            "left-[6%] top-[8%]",
          ].join(" ")}
        >
          {/* Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.2}
          >
            <p
              className="uppercase tracking-[0.35em] text-white/40 mb-4 text-xs"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "#ffffff",
                background: "linear-gradient(90deg, #ff0000, #00ff00, #0000ff)",
                backgroundSize: "200% 200%",
                animation: "gradient-move 3s linear infinite",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Game Developer · Technical Artist . Graphics Programmer
            </p>


          </motion.div>

          {/* Body */}
          <motion.div
            className={[
              "mt-10",
              "leading-[1.9]",
              "backdrop-blur-sm bg-black/70 p-6 rounded-lg",
              "max-w-[88vw] sm:max-w-[78vw] md:max-w-[40vw]",
              "text-[clamp(20px,1vw,30px)]",
            ].join(" ")}
            style={{
              fontFamily: "font-JetBrains Mono",
              letterSpacing: "-0.01em",


            }}
            variants={fadeUp}
            initial="hidden"
            animate="show"
           
          >
            {ABOUT_PARAGRAPHS.map((text, i) => (
              <TypewriterParagraph
                key={i}
                text={text}
                isLast={i === ABOUT_PARAGRAPHS.length}
                isActive={i <= activeIndex}
                onDone={() => {
                  if (
                    i === activeIndex &&
                    i < ABOUT_PARAGRAPHS.length
                  ) {
                    setActiveIndex(i + 1);
                  }
                }}
              />
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex flex-wrap gap-4 mt-10"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.8}
          >
            <button
              className={[
                "px-7 py-3 rounded-md",
                "bg-amber-400 text-black",
                "font-semibold tracking-wide",
                "hover:bg-amber-300",
                "transition-all duration-300",
                "hover:scale-[1.03]",
                "active:scale-[0.98]",
              ].join(" ")}
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              View My Work
            </button>

            <button
              className={[
                "px-7 py-3 rounded-md",
                "border border-white/20",
                "bg-white/5 backdrop-blur-sm",
                "text-white",
                "font-semibold tracking-wide",
                "hover:bg-white/10",
                "hover:border-white/40",
                "transition-all duration-300",
                "hover:scale-[1.03]",
                "active:scale-[0.98]",
              ].join(" ")}
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}