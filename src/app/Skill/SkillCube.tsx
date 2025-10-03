"use client";
import React, { useEffect, useState } from 'react';
import styles from './SkillCube.module.css';

interface SkillCubeProps {
  skill: string;
  percent: number;
  index: number;
}

const SkillCube: React.FC<SkillCubeProps> = ({ skill, percent, index }) => {
  const [showProgress, setShowProgress] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const revealDelay = 500 + (index * 700); // Stagger the reveal
    const timer = setTimeout(() => setShowContent(true), revealDelay);
    const progressTimer = setTimeout(() => setShowProgress(true), revealDelay + 500);
    const coverTimer = setTimeout(() => setShowCover(false), revealDelay + 900);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(progressTimer);
      clearTimeout(coverTimer);
    };
  }, [index]);

  useEffect(() => {
    if (showProgress) {
      const duration = 1000; // 1 second
      const steps = 60;
      const increment = percent / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= percent) {
          setCount(percent);
          clearInterval(timer);
        } else {
          setCount(Math.round(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [showProgress, percent]);

  return (
    <div className={styles.scene}>
      <div className={styles.cuboid}>
        <div className={`${styles.face} ${styles.front}`}>
          <span>{skill}</span>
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
        {showCover && <div className={`${styles.hollowCover} ${showContent ? styles.slideOut : ''}`} />}
        <div className={`${styles.face} ${styles.back}`}></div>
        <div className={`${styles.face} ${styles.top}`}></div>
        <div className={`${styles.face} ${styles.bottom}`}></div>
        <div className={`${styles.face} ${styles.left}`}></div>
        <div className={`${styles.face} ${styles.right}`}></div>
      </div>
    </div>
  );
};

export default SkillCube;
