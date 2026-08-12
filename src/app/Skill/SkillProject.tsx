"use client";
import React from 'react';
import styles from './SkillProject.module.css';
import ProjectCube from '../SkillProject/ProjectCube';
import SkillCube from '../Skill/SkillCube';
import userdata from '@/data/userdata';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  media: string[];
  link: string;
}

interface Skill {
  skill: string;
  percent: number;
}

const projects: Project[] = userdata.projects;
const skills: Skill[] = userdata.skills;

export default function SkillProject() {
  return (
    <div className={styles.container}>

      {/* ── Skills ─────────────────────────────────────────────── */}
      <section className={styles.skillsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>01</span>
          <h2 className={styles.sectionTitle}>Expertise & Skills</h2>
        </div>
        <div className={styles.skillsGrid}>
          {skills.map((s, idx) => (
            <SkillCube key={idx} {...s} index={idx} width={420} />
          ))}
        </div>
      </section>

      {/* ── Divider ────────────────────────────────────────────── */}
      <div className={styles.divider} />

      {/* ── Projects ───────────────────────────────────────────── */}
      <section className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>02</span>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
        </div>

        <div className={styles.projectsList}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectRow}>
              {/* index number */}
              <span className={styles.projectIndex}>
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* 3-D cube */}
              <div className={styles.cubeArea}>
                <ProjectCube project={project} index={index} size={280} />
              </div>

              {/* text info panel */}
              <div className={styles.projectMeta}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                <div className={styles.techRow}>
                  {project.technologies.map((tech, i) => (
                    <span key={i} className={styles.techBadge}>{tech}</span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.viewLink}
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
