import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.content}>
        <p className={styles.greeting}>Hi, my name is</p>
        <h1 className={styles.name}>Alex Chen</h1>
        <h2 className={styles.tagline}>I build things for the web.</h2>
        <p className={styles.description}>
          Full-stack developer specializing in building exceptional digital
          experiences. Currently focused on creating accessible, performant
          web applications.
        </p>
        <div className={styles.ctas}>
          <a href="#projects" className={styles.btnPrimary}>
            View My Work
          </a>
          <a href="#contact" className={styles.btnSecondary}>
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
