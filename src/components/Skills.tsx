import styles from './Skills.module.css';

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'HTML/CSS', 'JavaScript'],
  },
  {
    category: 'Backend & Data',
    skills: ['Node.js', 'REST APIs', 'PostgreSQL', 'Prisma'],
  },
  {
    category: 'Tools & DevOps',
    skills: ['Git', 'Playwright', 'CI/CD', 'Browser Automation'],
  },
  {
    category: 'Domain',
    skills: ['Solution Architecture', 'Product Development', 'Onboarding', 'AI Agents'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <div key={group.category} className={styles.group}>
              <h3 className={styles.category}>{group.category}</h3>
              <div className={styles.chips}>
                {group.skills.map((skill) => (
                  <span key={skill} className={styles.chip}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
