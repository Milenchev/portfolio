type Visual = 'handoff' | 'tokens' | 'focus' | 'migrate';

/** Small drawings made of real UI parts, one per card. */
export function StrengthVisual({ kind }: { kind: Visual }) {
  if (kind === 'handoff')
    return (
      <div className="v-handoff" aria-hidden="true">
        <span className="frame">Button</span>
        <span className="wire" />
        <code>{'<Button />'}</code>
      </div>
    );
  if (kind === 'tokens')
    return (
      <div className="v-tokens" aria-hidden="true">
        {['950', '800', '600', '400', '200'].map((step) => (
          <span key={step} className={`s${step}`}>
            <i />
            {step}
          </span>
        ))}
      </div>
    );
  if (kind === 'focus')
    return (
      <div className="v-focus" aria-hidden="true">
        <span className="pill">Continue</span>
        <span className="key">Tab</span>
      </div>
    );
  return (
    <div className="v-migrate" aria-hidden="true">
      <span className="old" />
      <span className="arrow" />
      <span className="new" />
    </div>
  );
}
