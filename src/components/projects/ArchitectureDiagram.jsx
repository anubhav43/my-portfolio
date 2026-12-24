import { Fragment } from 'react';
import { cx, tones } from '../../lib/utils';

function Node({ node, active }) {
  const { label, note, icon: Icon, tone, layers } = node;
  const color = tones[tone];
  return (
    <div className={cx('rounded-xl border bg-navy p-4 transition duration-300', active ? cx(color.border, '-translate-y-1 bg-raised') : 'border-line')}>
      <div className="flex items-center gap-3">
        <span className={cx('grid size-11 shrink-0 place-items-center rounded-lg', color.soft, color.text)}><Icon size={22} aria-hidden="true" /></span>
        <div className="min-w-0 leading-snug">
          <p className="font-display font-bold text-snow">{label}</p>
          <p className="text-[0.9375rem]">{note}</p>
        </div>
      </div>
      {layers && (
        <ol className="mt-3.5 grid grid-cols-3 gap-1.5 lg:grid-cols-1">
          {layers.map((layer) => <li key={layer} className="rounded-md bg-blue/25 px-1 py-1.5 text-center text-sm sm:text-[0.9375rem] font-medium text-snow lg:px-3 lg:text-left">{layer}</li>)}
        </ol>
      )}
    </div>
  );
}

/** Points right on wide screens and down on smaller ones. */
function Connector() {
  return (
    <div aria-hidden="true" className="grid h-9 place-items-center lg:h-auto lg:w-10 lg:shrink-0">
      <svg viewBox="0 0 34 16" className="h-4 w-[34px] rotate-90 lg:rotate-0">
        <path className="flow-line" d="M0 8h25" stroke="var(--color-cyan)" strokeWidth="2.5" strokeDasharray="4 4" />
        <path d="m23 2 8 6-8 6" fill="none" stroke="var(--color-cyan)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Parts of the same stage sit side by side on tablets and stack inside their column on wide screens. */
export default function ArchitectureDiagram({ columns, active }) {
  return (
    <div role="group" aria-label="Architecture, from the visitor to the data" className="mx-auto flex max-w-2xl flex-col lg:max-w-none lg:flex-row lg:items-center">
      {columns.map((nodes, i) => (
        <Fragment key={nodes[0].id}>
          {i > 0 && <Connector />}
          <div className={cx('grid gap-3 lg:min-w-0 lg:flex-1 lg:grid-cols-1', nodes.length > 1 && 'sm:grid-cols-2')}>
            {nodes.map((node) => <Node key={node.id} node={node} active={active === node.id} />)}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
