export function Progress({ step, total }: { step: number; total: number }) {
  return <div
    className="progress"
    role="progressbar"
    aria-label={`Etapa ${step} de ${total}`}
    aria-valuemin={1}
    aria-valuemax={total}
    aria-valuenow={step}
  >
    {Array.from({ length: total }, (_, i) => <span aria-hidden="true" className={i < step ? 'active' : ''} key={i} />)}
  </div>
}
