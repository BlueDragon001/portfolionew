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
  width = 100,    // 100% of viewport width
  height = 100,   // 100% of viewport height
  depth = 100,    // matching height for good proportions
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  className = '',
  children
}: CubeProps) {
  const cubeStyle = {
    '--cube-width': `${width}vw`,     // changed to vw
    '--cube-height': `${height}vh`,   // changed to vh
    '--cube-depth': `${depth}vh`,     // keep depth relative to height
    '--rotate-x': `${rotateX}deg`,
    '--rotate-y': `${rotateY}deg`,
    '--rotate-z': `${rotateZ}deg`
  } as React.CSSProperties;

  return (
    <div className={`${styles.cube_container} ${className}`}>
      <div className={styles.cube} style={cubeStyle}>
        <div className={`${styles.face} ${styles.front}`}></div>
        <div className={`${styles.face} ${styles.back}`}>
          <div className={`${styles.face} ${styles.back}`}>
            <div className="flex flex-row justify-between items-center w-full">
              <div className={styles.section}>About Me</div>
              <div className={styles.section}>Skills</div>
              <div className={styles.section}>Projects</div>
            </div>
          </div>


        </div> 

        <div className={`${styles.face} ${styles.right}`}></div>
        <div className={`${styles.face} ${styles.left}`}></div>
        <div className={`${styles.face} ${styles.top}`}></div>
        <div className={`${styles.face} ${styles.bottom}`}></div>
        {children}
      </div>
    </div>
  );
}