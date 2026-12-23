import { Check } from "./learning-icons";
import SignOut from "@/app/minat/sign-out";
import styles from "./learning-shell.module.css";

const stages = ["Eksplorasi minat", "Pilihan proyek", "Kemampuan awal"];

function Steps({ step }: { step: number }) {
  return (
    <ol className={styles.steps} aria-label={`Langkah ${step} dari 3`}>
      {stages.map((title, index) => (
        <li key={title} aria-current={step === index + 1 ? "step" : undefined}
          className={index + 1 < step ? styles.past : undefined}>
          <span className={styles.marker} aria-hidden="true">
            {index + 1 < step ? <Check /> : index + 1}
          </span>
          <span>{title}</span>
        </li>
      ))}
    </ol>
  );
}

export default function LearningShell({ step, heading, accent, description, children }: {
  step?: 1 | 2 | 3; heading: string; accent: string; description: string; children: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <header className={styles.panel}>
        <div className={styles.bar}>
          <div className={styles.brand}><span className="logo" aria-hidden="true" />Rintis</div>
          <SignOut />
        </div>
        <div className={styles.intro}>
          <p>{heading} <span>{accent}</span></p>
          <p>{description}</p>
        </div>
        <div className={styles.art} aria-hidden="true" />
      </header>
      <main>
        <div className={styles.content}>
          {step && <Steps step={step} />}
          {children}
        </div>
      </main>
    </div>
  );
}
