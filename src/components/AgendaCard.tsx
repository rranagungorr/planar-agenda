import React from 'react';
import type { AgendaItem, AgendaPriority } from '../interfaces/Agenda';

interface AgendaCardProps {
  item: AgendaItem;
  onToggleComplete: (id: string) => void;
  onEdit: (item: AgendaItem) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_LABELS: Record<AgendaPriority, string> = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
};

export const AgendaCard: React.FC<AgendaCardProps> = ({
  item,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  return (
    <article
      className={`rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 shadow-2xs ${
        item.completed ? 'opacity-70' : ''
      }`}
      style={{
        backgroundColor: item.completed ? 'var(--tone-100)' : 'var(--tone-50)',
        borderColor: 'var(--tone-200)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <label className="flex items-start gap-3.5 cursor-pointer select-none flex-1">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => onToggleComplete(item.id)}
            className="mt-1.5 w-5 h-5 rounded cursor-pointer accent-current shrink-0"
          />
          <div className="space-y-1.5">
            <h3
              className={`font-semibold text-lg leading-snug ${
                item.completed ? 'line-through opacity-70' : ''
              }`}
            >
              {item.title}
            </h3>
            {item.content && (
              <p className="text-base opacity-80 whitespace-pre-line leading-relaxed">
                {item.content}
              </p>
            )}
          </div>
        </label>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="text-sm px-3 py-1.5 rounded-lg border hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: 'var(--tone-100)',
              borderColor: 'var(--tone-300)',
            }}
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            className="text-sm px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
          >
            Sil
          </button>
        </div>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t text-sm"
        style={{ borderColor: 'var(--tone-200)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="px-3 py-1 rounded-lg font-medium"
            style={{ backgroundColor: 'var(--tone-200)' }}
          >
            {item.category}
          </span>
          <span
            className="px-3 py-1 rounded-lg font-medium text-white"
            style={{
              backgroundColor:
                item.priority === 'high'
                  ? 'var(--tone-700)'
                  : item.priority === 'medium'
                  ? 'var(--tone-500)'
                  : 'var(--tone-300)',
              color: item.priority === 'low' ? 'var(--tone-900)' : '#ffffff',
            }}
          >
            {PRIORITY_LABELS[item.priority]} Öncelik
          </span>
        </div>

        <span className="opacity-75 font-medium">Tarih: {item.date}</span>
      </div>
    </article>
  );
};