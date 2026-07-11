"use client";
import React, { useState, useEffect, memo } from 'react';
import Image from 'next/image';
import styles from './ProjectCube.module.css';

interface ProjectProps {
  project: {
    title: string;
    description: string;
    technologies: string[];
    image: string[];
  };
  index: number;
  size?: number;
  onViewProject?: () => void;
}

const ProjectCube: React.FC<ProjectProps> = ({ project, index, size = 320, onViewProject }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [rotation, setRotation] = useState<number>(180); // start showing image (front)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  const rotate = (dir: 1 | -1) => {
    setRotation(prev => prev + dir * 90);
  };

  const sizePx = `${size}px`;
  const halfPx = `${size / 2}px`;
  const scale = size / 320;

  const wrapperStyle: React.CSSProperties & Record<string, string> = {
    width: sizePx,
    height: sizePx,
    ['--cube-size']: sizePx,
  };

  const faceBase: React.CSSProperties = { width: sizePx, height: sizePx };

  const faces = {
    front:  { ...faceBase, transform: `translateZ(${halfPx})` },
    back:   { ...faceBase, transform: `rotateY(180deg) translateZ(${halfPx})` },
    right:  { ...faceBase, transform: `rotateY(90deg) translateZ(${halfPx})` },
    left:   { ...faceBase, transform: `rotateY(-90deg) translateZ(${halfPx})` },
    top:    { ...faceBase, transform: `rotateX(90deg) translateZ(${halfPx})` },
    bottom: { ...faceBase, transform: `rotateX(-90deg) translateZ(${halfPx})` },
  };

  return (
    <div
      className={`${styles.cubeWrapper} ${isVisible ? styles.visible : ''}`}
      style={wrapperStyle}
    >
      {/* Rotation controls */}
      <button
        className={`${styles.rotateBtn} ${styles.rotateBtnLeft}`}
        onClick={() => rotate(-1)}
        aria-label="Rotate left"
      >
        ‹
      </button>
      <button
        className={`${styles.rotateBtn} ${styles.rotateBtnRight}`}
        onClick={() => rotate(1)}
        aria-label="Rotate right"
      >
        ›
      </button>

      <div
        className={styles.cube}
        style={{
          width: sizePx,
          height: sizePx,
          transform: `rotateY(${rotation}deg)`,
        }}
      >
        {/* FRONT — image */}
        <div className={`${styles.face} ${styles.front}`} style={faces.front}>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={project.image[0]} // Use the first image for the front face  
              alt={project.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes={sizePx}
              priority={false}
            />
            <div className={styles.imageOverlay}>
              <span className={styles.imageTitle}>{project.title}</span>
            </div>
          </div>
        </div>

        {/* BACK — info */}
        <div className={`${styles.face} ${styles.back}`} style={faces.back}>
          <div className={styles.projectInfo} style={{ padding: `${20 * scale}px`, gap: `${10 * scale}px` }}>
            <h3 style={{ fontSize: `${20 * scale}px` }}>{project.title}</h3>
            <p style={{ fontSize: `${13 * scale}px` }}>{project.description}</p>
            <div className={styles.technologies}>
              {project.technologies.map((tech, i) => (
                <span key={i} className={styles.tech} style={{ fontSize: `${11 * scale}px` }}>{tech}</span>
              ))}
            </div>
            <button
              type="button"
              onClick={onViewProject}
              className={styles.link}
              style={{ fontSize: `${13 * scale}px`, marginTop: `${10 * scale}px` }}
            >
              View Project →
            </button>
          </div>
        </div>

        {/* Side faces */}
        <div className={`${styles.face} ${styles.right}`} style={faces.right} >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={project.image[1]||project.image[0]} // Use the second image for the right face
              alt={project.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes={sizePx}
              priority={false}
            />
            <div className={styles.imageOverlay}>
              <span className={styles.imageTitle}>{project.title}</span>
            </div>
          </div>
        </div>
        <div className={`${styles.face} ${styles.left}`}  style={faces.left} >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={project.image[2]||project.image[0]} // Use the third image for the left face
              alt={project.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes={sizePx}
              priority={false}
            />
            <div className={styles.imageOverlay}>
              <span className={styles.imageTitle}>{project.title}</span>
            </div>
          </div>
        </div>
        <div className={`${styles.face} ${styles.top}`}   style={faces.top} >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            
          </div>
        </div>
        <div className={`${styles.face} ${styles.bottom}`} style={faces.bottom} >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ProjectCube);
