import "./service-pages.css";

/** A short list of plain steps: a serif title and one sentence each. */
export function NextSteps({ steps, label }: { steps: readonly { title: string; body: string }[]; label?: string }) {
  return (
    <ol className="sv-steps" aria-label={label}>
      {steps.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.body}</span></li>)}
    </ol>
  );
}
