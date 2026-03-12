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
              <span>CB</span>
            </div>
          </div>

          <div className={styles.text}>
            <p>
              I'm a Lead Forward Deployed Engineer at Ranger, where I drive
              technical project management and collaborate across operations,
              product, and engineering to enhance internal and external tooling.
            </p>
            <p>
              Before Ranger, I served as a College Advisor with Duke College
              Advising Corps, where I was awarded Staff Member of the Year.
              I hold a Master's in Computer Science from Tufts University and
              a Bachelor's in Neuroscience from Duke University.
            </p>
            <p>
              I'm passionate about building tools that help teams ship better
              software, faster — and bringing a human-centric approach to
              every solution I build.
            </p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>4+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>MS</span>
                <span className={styles.statLabel}>Computer Science, Tufts</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>BS</span>
                <span className={styles.statLabel}>Neuroscience, Duke</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
