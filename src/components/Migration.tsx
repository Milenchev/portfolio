import { useState } from 'react';
import { Segmented } from './Segmented';

const views = ['before', 'after'] as const;

export function Migration() {
  const [view, setView] = useState<(typeof views)[number]>('before');

  return (
    <section id="migration" className="migration">
      <div>
        <h2>Moving products to the new design</h2>
        <p>
          New and legacy screens have to end up speaking the same language. I update them directly,
          following the system’s patterns and replacing one-off styles with shared components.
        </p>
        <p>
          Switch the example, then change the theme at the top of the page. Only the “after” version
          follows.
        </p>
      </div>
      <div className="demo">
        <Segmented label="Version" options={views} value={view} onChange={setView} />
        <div className={view === 'before' ? 'booking legacy' : 'booking modern'}>
          <div>
            <strong>Sofia to Lisbon</strong>
            <span>Fri 12 Mar, direct</span>
          </div>
          <b>€129</b>
          <button type="button">Select</button>
        </div>
        <p className="note">An illustrative component, not taken from any employer’s product.</p>
      </div>
    </section>
  );
}
