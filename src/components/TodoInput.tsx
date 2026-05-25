import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import type { Priority } from '@/types';

type TodoInputProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const PRIORITIES: { label: string; value: Priority; color: string }[] = [
  { label: 'Low', value: 'low', color: 'text-emerald-400' },
  { label: 'Med', value: 'medium', color: 'text-amber-400' },
  { label: 'High', value: 'high', color: 'text-rose-400' },
];

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onAdd(text, priority);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-text placeholder:text-muted outline-none focus:border-primary transition-colors text-sm"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-12 h-12 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>
      <div className="flex gap-2">
        {PRIORITIES.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={clsx(
              'flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors',
              priority === p.value
                ? 'border-primary bg-primary/20 text-text'
                : 'border-border bg-card text-muted hover:border-primary/50'
            )}
          >
            <span className={p.color}>●</span>{' '}{p.label}
          </button>
        ))}
      </div>
    </form>
  );
}
