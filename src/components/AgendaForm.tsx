import React, { useEffect, useState } from 'react';
import type {
  AgendaCategory,
  AgendaItem,
  AgendaPriority,
} from '../interfaces/Agenda';

interface AgendaFormProps {
  editingItem: AgendaItem | null;
  onSave: (
    data: Omit<AgendaItem, 'id' | 'createdAt'>,
    existingId?: string
  ) => void;
  onCancelEdit: () => void;
}

export const AgendaForm: React.FC<AgendaFormProps> = ({
  editingItem,
  onSave,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<AgendaCategory>('Günlük Plan');
  const [priority, setPriority] = useState<AgendaPriority>('medium');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setContent(editingItem.content);
      setCategory(editingItem.category);
      setPriority(editingItem.priority);
      setDate(editingItem.date);
      setError('');
    } else {
      setTitle('');
      setContent('');
      setCategory('Günlük Plan');
      setPriority('medium');
      setDate(new Date().toISOString().slice(0, 10));
    }
  }, [editingItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Lütfen bir başlık girin.');
      return;
    }

    onSave(
      {
        title: title.trim(),
        content: content.trim(),
        category,
        priority,
        date,
        completed: editingItem ? editingItem.completed : false,
      },
      editingItem?.id
    );

    if (!editingItem) {
      setTitle('');
      setContent('');
    }
    setError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border p-6 shadow-xs space-y-4 transition-colors"
      style={{
        backgroundColor: 'var(--tone-100)',
        borderColor: 'var(--tone-200)',
      }}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">
          {editingItem ? 'Ajanda Kaydını Güncelle' : '+ Yeni Ajanda Kaydı / Görev'}
        </h2>
        {editingItem && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm px-3 py-1.5 rounded-lg border cursor-pointer"
            style={{
              backgroundColor: 'var(--tone-50)',
              borderColor: 'var(--tone-300)',
            }}
          >
            Vazgeç
          </button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-700 bg-red-100/80 px-4 py-2.5 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Başlık (Örn: Sprint toplantı notları...)"
          className="w-full px-4 py-2.5 rounded-xl border text-base outline-none"
          style={{
            backgroundColor: 'var(--tone-50)',
            borderColor: 'var(--tone-300)',
          }}
        />

        <div className="grid grid-cols-3 gap-2.5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as AgendaCategory)}
            className="px-3 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--tone-50)',
              borderColor: 'var(--tone-300)',
            }}
          >
            <option value="Günlük Plan">Günlük Plan</option>
            <option value="İş & Eğitim">İş & Eğitim</option>
            <option value="Kişisel Notlar">Kişisel Notlar</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as AgendaPriority)}
            className="px-3 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--tone-50)',
              borderColor: 'var(--tone-300)',
            }}
          >
            <option value="low">Düşük Öncelik</option>
            <option value="medium">Orta Öncelik</option>
            <option value="high">Yüksek Öncelik</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--tone-50)',
              borderColor: 'var(--tone-300)',
            }}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3.5">
        <textarea
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Not detayları, alt maddeler veya açıklama..."
          className="flex-1 px-4 py-2.5 rounded-xl border text-base outline-none resize-none"
          style={{
            backgroundColor: 'var(--tone-50)',
            borderColor: 'var(--tone-300)',
          }}
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl text-base font-medium text-white shrink-0 self-end sm:self-stretch flex items-center justify-center hover:opacity-95 transition-opacity cursor-pointer"
          style={{ backgroundColor: 'var(--tone-600)' }}
        >
          {editingItem ? 'Değişiklikleri Kaydet' : 'Ajandaya Ekle'}
        </button>
      </div>
    </form>
  );
};