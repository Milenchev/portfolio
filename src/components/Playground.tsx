import { useState } from 'react';
import type { Theme } from '../theme';
import { Segmented } from './Segmented';

type Props = {
  theme: Theme;
  set: <K extends keyof Theme>(key: K, value: Theme[K]) => void;
};

export function Playground({ theme, set }: Props) {
  const [inspect, setInspect] = useState(false);
  const [trip, setTrip] = useState<'return' | 'one way'>('return');
  const [searched, setSearched] = useState(false);

  return (
    <div className="playground">
      <div className="controls">
        <Segmented label="Brand" options={['cobalt', 'plum', 'pine'] as const} value={theme.brand} onChange={(v) => set('brand', v)} />
        <Segmented label="Mode" options={['light', 'dark'] as const} value={theme.mode} onChange={(v) => set('mode', v)} />
        <Segmented label="Corners" options={['sharp', 'soft', 'round'] as const} value={theme.corners} onChange={(v) => set('corners', v)} />
        <Segmented label="Spacing" options={['compact', 'comfortable'] as const} value={theme.density} onChange={(v) => set('density', v)} />
      </div>

      <div className={inspect ? 'specimen inspect' : 'specimen'}>
        <form
          className="card"
          data-token="surface.raised"
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
        >
          <p className="card-title">Find a flight</p>
          <div data-token="space.control">
            <Segmented label="Trip" options={['return', 'one way'] as const} value={trip} onChange={setTrip} />
          </div>
          <div className="fields">
            <label className="field" data-token="radius.control">
              From
              <input defaultValue="Sofia" />
            </label>
            <label className="field">
              To
              <input defaultValue="Lisbon" />
            </label>
          </div>
          <button className="button" data-token="color.action">
            Search flights
          </button>
          <p className="status" role="status">
            {searched ? 'This is a demo component, so no flights are searched.' : ''}
          </p>
        </form>
      </div>

      <label className="check">
        <input type="checkbox" checked={inspect} onChange={(e) => setInspect(e.target.checked)} />
        Show token names
      </label>
    </div>
  );
}
