import { motion } from 'framer-motion';
import { workflow } from '../data/portfolio';
import { cx } from '../lib/utils';

/** The delivery workflow, drawn as a pipeline. Selecting a stage highlights its skills. */
export default function WorkflowFilter({ selected, onSelect }) {
  const stage = workflow.find((item) => item.id === selected);
  return (
    <>
      <p aria-live="polite" className="-mt-7 mb-10 min-h-[3.200em] text-lg sm:min-h-[1.600em]">
        {stage ? <><strong className="text-snow">{stage.label}:</strong> {stage.note}. Select it again to clear.</> : 'Select a stage of the delivery workflow to highlight its tools.'}
      </p>
      <div role="group" aria-label="Highlight skills by workflow stage" className="mb-5 grid grid-cols-3 gap-y-1.5 min-[720px]:grid-cols-6">
        {workflow.map(({ id, label }) => {
          const on = selected === id;
          return (
            <button
              key={id} type="button" aria-pressed={on} onClick={() => onSelect(on ? null : id)}
              className={cx(
                'relative -mr-2.5 min-h-14 pr-2 pl-4 font-display font-bold transition-colors [clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%,16px_50%)] last:mr-0 focus-visible:text-cyan focus-visible:underline max-[719px]:nth-[3n]:mr-0 lg:text-lg',
                on ? 'text-abyss' : 'bg-raised text-snow hover:bg-line',
              )}
            >
              {on && <motion.span layoutId="stage" className="absolute inset-0 bg-cyan" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span className="relative">{label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
