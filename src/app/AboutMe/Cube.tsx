import Skill from '../Skill/Skill' // Adjust import path as needed
import { aboutMeData, projectsData } from './mockData';
import styles from './Cube.module.css';

interface CubeProps {
  width?: number;
  height?: number;
  depth?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function Cube({
  width = 100,
  height = 100,
  depth = 100,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  className = '',
  children
}: CubeProps) {
  const cubeStyle = {
    '--cube-width': `${width}vw`,
    '--cube-height': `${height}vh`,
    '--cube-depth': `${depth}vh`,
    '--rotate-x': `${rotateX}deg`,
    '--rotate-y': `${rotateY}deg`,
    '--rotate-z': `${rotateZ}deg`
  } as React.CSSProperties;

  return (
    <div className={`${styles.cube_container} ${className}`}>
      <div className={styles.cube} style={cubeStyle}>
        {/* Front face: Door with welcome mat */}
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.door}></div>
          <div className={styles.welcomeMat}>Welcome</div>
        </div>
        {/* Back face: Content with sections */}
        <div className={`${styles.face} ${styles.back}`}>
          <div className={styles.spotlight}></div>
          <div className={styles.wallFrame}>
            <div className={styles.content}>
              <section className={styles.aboutSection}>
                <h2>About Me</h2>
                <p className={styles.intro}>{aboutMeData.intro}</p>
                <p>{aboutMeData.description}</p>
                <ul className={styles.highlights}>
                  {aboutMeData.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className={styles.skillsSection}>
                <h2>Skills</h2>
                <Skill />
              </section>

              <section className={styles.projectsSection}>
                <h2>Projects</h2>
                <div className={styles.projectsGrid}>
                  {projectsData.map((project, index) => (
                    <div key={index} className={styles.projectCard}>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className={styles.techStack}>
                        {project.tech.map((tech, i) => (
                          <span key={i} className={styles.techTag}>{tech}</span>
                        ))}
                      </div>
                      <a href={project.link} className={styles.projectLink}>View Project</a>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
          <div className={styles.plant}></div>
        </div>
        {/* Right face: Window with picture frame */}
        <div className={`${styles.face} ${styles.right}`}>
          <div className={styles.window}></div>
          <div className={styles.pictureFrame}></div>
        </div>
        {/* Left face: Window with lamp */}
        <div className={`${styles.face} ${styles.left}`}>
          <div className={styles.window}></div>
          <div className={styles.lamp}></div>
        </div>
        {/* Top face: Roof with chimney */}
        <div className={`${styles.face} ${styles.top}`}>
          <div className={styles.roof}></div>
          <div className={styles.chimney}></div>
        </div>
        {/* Bottom face: Floor with rug */}
        <div className={`${styles.face} ${styles.bottom}`}>
          <div className={styles.floor}></div>
          <div className={styles.rug}></div>
        </div>
        {children}
      </div>
    </div>
  );
}