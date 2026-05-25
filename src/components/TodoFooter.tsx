import clsx from 'clsx';
import type { FilterType } from '@/types';

type TodoFooterProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFooter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  if (activeCount === 0 && completedCount === 0) return null;

  return (
    <div className="mt-4 flex items-center justify-between gap-2 flex-wrap">
      <span className="text-xs text-muted">
        {activeCount} task{activeCount !== 1 ? 's' : ''} left
      </span>

      <div className="flex gap-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
              filter === f.value
                ? 'bg-primary text-white'
                : 'text-muted hover:text-text hover:bg-card'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-muted hover:text-rose-400 transition-colors"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
