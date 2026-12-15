export function Progress({ step, total }: { step: number; total: number }) {
  return <div className="progress" aria-label={`Etapa ${step} de ${total}`}>
    {Array.from({ length: total }, (_, i) => <span className={i < step ? 'active' : ''} key={i} />)}
  </div>
}
