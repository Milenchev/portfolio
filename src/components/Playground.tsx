import { useState } from 'react';
import { Segmented } from './Segmented';

const brands = ['crimson', 'cobalt', 'pine'] as const;
const modes = ['dark', 'light'] as const;
const corners = ['sharp', 'soft', 'round'] as const;
const densities = ['compact', 'comfortable'] as const;

/** A small themed component. The controls only change data attributes; tokens do the rest. */
export function Playground() {
  const [brand, setBrand] = useState<(typeof brands)[number]>('crimson');
  const [mode, setMode] = useState<(typeof modes)[number]>('dark');
  const [corner, setCorner] = useState<(typeof corners)[number]>('soft');
  const [density, setDensity] = useState<(typeof densities)[number]>('comfortable');
  const [inspect, setInspect] = useState(false);
  const [searched, setSearched] = useState(false);

  return (
    <div className="playground">
      <div className="controls">
        <Segmented label="Brand" options={brands} value={brand} onChange={setBrand} />
        <Segmented label="Mode" options={modes} value={mode} onChange={setMode} />
        <Segmented label="Corners" options={corners} value={corner} onChange={setCorner} />
        <Segmented label="Spacing" options={densities} value={density} onChange={setDensity} />
        <label className="check">
          <input type="checkbox" checked={inspect} onChange={(e) => setInspect(e.target.checked)} />
          Show token names
        </label>
      </div>

      <div
        className={inspect ? 'specimen inspect' : 'specimen'}
        data-brand={brand}
        data-mode={mode}
        data-corners={corner}
        data-density={density}
      >
        <form
          className="card"
          data-token="surface.raised"
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
        >
          <p className="card-title">Find a flight</p>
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
          <button className="action" data-token="color.action">
            Search flights
          </button>
          <p className="status" role="status">
            {searched ? 'A demo component, so no flights are searched.' : ''}
          </p>
        </form>
      </div>
    </div>
  );
}
