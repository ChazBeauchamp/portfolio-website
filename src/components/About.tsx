import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A little background</p>

        <div className={styles.grid}>
          <div className={styles.photo}>
            <div className={styles.placeholder}>
              <span>AC</span>
            </div>
          </div>

          <div className={styles.text}>
            <p>
              I'm a software developer with a passion for creating clean,
              efficient, and user-friendly applications. With experience across
              the full stack, I enjoy turning complex problems into simple,
              elegant solutions.
            </p>
            <p>
              When I'm not writing code, you can find me exploring new
              technologies, contributing to open-source projects, or hiking
              in the mountains.
            </p>
            <p>
              I'm currently working on building tools that help developers
              ship better software, faster.
            </p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>15+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>5+</span>
                <span className={styles.statLabel}>Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
