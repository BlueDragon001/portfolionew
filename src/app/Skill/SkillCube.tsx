"use client";
import React, { useEffect, useState, memo } from 'react';
import styles from './SkillCube.module.css';

interface SkillCubeProps {
  skill: string;
  percent: number;
  index: number;
  /** Visual width of the cuboid in px. Height is derived as width / 4. */
  width: number;
  /** Depth (thickness) of the cuboid in px. Defaults to width / 8. */
  depth?: number;
}

const SkillCube: React.FC<SkillCubeProps> = ({
  skill,
  percent,
  index,
  width,
  depth,
}) => {
  const h = Math.round(width / 4);           // height = width / 4
  const d = depth ?? Math.round(width / 8);  // depth  = width / 8
  const half = d / 2;                        // half-depth for translateZ

  const [showProgress, setShowProgress] = useState(false);
  const [revealed,     setRevealed]     = useState(false);
  const [coverGone,    setCoverGone]    = useState(false);
  const [count,        setCount]        = useState(0);

  // Stagger: shorter, linear delay
  const stagger = index * 180; // ms per card

  useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true),     stagger);
    const t2 = setTimeout(() => setShowProgress(true), stagger + 400);
    const t3 = setTimeout(() => setCoverGone(true),    stagger + 800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [stagger]);

  // Animated counter
  useEffect(() => {
    if (!showProgress) return;
    let current = 0;
    const steps = 60;
    const inc = percent / steps;
    const id = setInterval(() => {
      current += inc;
      if (current >= percent) { setCount(percent); clearInterval(id); }
      else                    { setCount(Math.round(current)); }
    }, 1000 / steps);
    return () => clearInterval(id);
  }, [showProgress, percent]);

  // ── inline styles derived purely from width / h / d ──────────────────────
  const wPx  = `${width}px`;
  const hPx  = `${h}px`;
  const dPx  = `${d}px`;
  const hlfPx = `${half}px`;

  const sceneStyle: React.CSSProperties = { width: wPx, height: hPx };
  const cuboidStyle: React.CSSProperties = { width: wPx, height: hPx };

  // Each face sized + positioned in JS so the geometry is always consistent
  const faceWH: React.CSSProperties = { width: wPx, height: hPx };
  const topBotH: React.CSSProperties = { width: wPx, height: dPx };
  const sideW: React.CSSProperties   = { width: dPx,  height: hPx,
                                          left: `${(width - d) / 2}px` };

  const frontTransform  = `translateZ(${hlfPx})`;
  const backTransform   = `translateZ(-${hlfPx})`;
  const topTransform    = `rotateX(90deg)  translateZ(${hlfPx})`;
  const botTransform    = `rotateX(-90deg) translateZ(${(h - half)}px)`;
  const leftTransform   = `rotateY(-90deg) translateZ(${width / 2}px)`;
  const rightTransform  = `rotateY(90deg)  translateZ(${width / 2}px)`;

  return (
    <div className={styles.scene} style={sceneStyle}>
      <div
        className={`${styles.cuboid} ${revealed ? styles.revealed : ''}`}
        style={cuboidStyle}
      >
        {/* FRONT — skill name + progress bar */}
        <div
          className={`${styles.face} ${styles.front}`}
          style={{ ...faceWH, transform: frontTransform }}
        >
          <span className={styles.skillName}>{skill}</span>
          <div className={styles.progressWrapper}>
            <div className={styles.progressContainer}>
              <div
                className={styles.progressBar}
                style={{ width: showProgress ? `${percent}%` : '0%' }}
              />
            </div>
            <span className={styles.percentageText}>{count}%</span>
          </div>
        </div>

        {/* BACK */}
        <div
          className={`${styles.face} ${styles.back}`}
          style={{ ...faceWH, transform: backTransform }}
        />

        {/* TOP */}
        <div
          className={`${styles.face} ${styles.top}`}
          style={{ ...topBotH, transform: topTransform }}
        />

        {/* BOTTOM */}
        <div
          className={`${styles.face} ${styles.bottom}`}
          style={{ ...topBotH, transform: botTransform }}
        />

        {/* LEFT */}
        <div
          className={`${styles.face} ${styles.left}`}
          style={{ ...sideW, transform: leftTransform }}
        />

        {/* RIGHT */}
        <div
          className={`${styles.face} ${styles.right}`}
          style={{ ...sideW, transform: rightTransform }}
        />

        {/* Reveal cover — slides away once content is ready */}
        {!coverGone && (
          <div
            className={`${styles.hollowCover} ${revealed ? styles.slideOut : ''}`}
            style={{ transform: `translateZ(${half + 1}px)` }}
          />
        )}
      </div>
    </div>
  );
};

export default memo(SkillCube);
