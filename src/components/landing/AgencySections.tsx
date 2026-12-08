import { useLocale } from "@/i18n/LocaleProvider";
import styles from "./landing.module.css";

export default function AgencySections() {
  const { process, about } = useLocale().t;

  return (
    <>
      <section className={styles.editorial} aria-labelledby="process-title">
        <p className={`mono ${styles.sectionLabel}`}>{process.label}</p>
        <h2 id="process-title">{process.title}</h2>
        <p className={styles.bodyCopy}>{process.text}</p>
        <ol className={styles.stages} role="list">
          {process.stages.map((stage, index) => (
            <li key={stage.title}>
              <span className={`mono ${styles.sectionLabel}`} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="about" tabIndex={-1} className={styles.editorial} aria-labelledby="about-title">
        <p className={`mono ${styles.sectionLabel}`}>{about.label}</p>
        <h2 id="about-title">{about.title}</h2>
        <div className={styles.aboutBody}>
          <div className={styles.bodyCopy}>
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ul className={styles.principles} role="list">
            {about.principles.map((principle) => <li key={principle}>{principle}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
