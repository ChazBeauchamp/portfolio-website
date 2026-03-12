import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.content}>
        <p className={styles.greeting}>Hi, my name is</p>
        <h1 className={styles.name}>Chaz Beauchamp</h1>
        <h2 className={styles.tagline}>Lead FDE @ Ranger | CS @ Tufts | Neuro @ Duke</h2>
        <p className={styles.description}>
          Results-oriented engineer leveraging a strong foundation in
          neuroscience and critical thinking to develop human-centric
          business solutions. Currently leading forward deployed engineering
          at Ranger.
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
