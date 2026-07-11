"use client";
import React, { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import styles from './SkillProject.module.css';
import ProjectCube from './ProjectCube';
import SkillCube from '../Skill/SkillCube';
import userdata from '@/data/userdata.json';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string[];
  link: string;
}

interface Skill {
  skill: string;
  percent: number;
}

const projects: Project[] = userdata.projects;
const skills: Skill[] = userdata.skills;

export default function SkillProject() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [skillCubeWidth, setSkillCubeWidth] = useState<number>(120);

  useEffect(() => {
    const updateWidth = () => {
      const screenWidth = window.innerWidth;
      const width = screenWidth/6;
      setSkillCubeWidth(width);
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const openLightbox = useCallback((project: Project) => {
    setSelected(project);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className={styles.container + "bg-black/400 backdrop-blur-md"}>

      {/* ── Skills ─────────────────────────────────────────────── */}
      <section className={styles.skillsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Expertise & Skills</h2>
        </div>
        <div className={styles.skillsGrid}>
          {skills.map((s, idx) => (
            <SkillCube key={idx} {...s} index={idx} width={skillCubeWidth} />
          ))}
        </div>
      </section>

      {/* ── Divider ────────────────────────────────────────────── */}
      <div className={styles.divider} />

      {/* ── Projects ───────────────────────────────────────────── */}
      <section className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <ProjectCube
              key={index}
              project={project}
              index={index}
              size={280}
              onViewProject={() => openLightbox(project)}
            />
          ))}
        </div>
      </section>

      {/* ── Lightbox ───────────────────────────────────────────── */}
      {selected && (
        <div
          className={styles.overlay}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className={styles.lightbox}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close">
              ✕
            </button>

            {/* left: cube */}
            <div className={styles.lbLeft}>
              <div className={styles.lbCubeWrap}>
                <ProjectCube project={selected} index={0} size={160} />
              </div>
              <h3 className={styles.lbTitle}>{selected.title}</h3>
            </div>

            {/* right: details */}
            <div className={styles.lbRight}>
              <p className={styles.lbDesc}>{selected.description}</p>

              <div className={styles.lbScreenshots}>
                {/* <Image
                  src={selected.image}
                  alt={`${selected.title} screenshot`}
                  width={400}
                  height={300}
                  
                  className={styles.lbScreenshot}
                /> */}
              </div>

              <div className={styles.techRow}>
                {selected.technologies.map((tech, i) => (
                  <span key={i} className={styles.techBadge}>{tech}</span>
                ))}
              </div>

              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.viewLink}
              >
                View Project →
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}