import React from 'react';
import type { AgendaCategory, UserProfile } from '../interfaces/Agenda';

interface SidebarProps {
  profile: UserProfile;
  activeView: 'agenda' | 'profile';
  onChangeView: (view: 'agenda' | 'profile') => void;
  selectedCategory: 'Tümü' | AgendaCategory;
  onSelectCategory: (cat: 'Tümü' | AgendaCategory) => void;
  counts: Record<'Tümü' | AgendaCategory, number>;
}

const CATEGORIES: ('Tümü' | AgendaCategory)[] = [
  'Tümü',
  'Günlük Plan',
  'İş & Eğitim',
  'Kişisel Notlar',
];

export const Sidebar: React.FC<SidebarProps> = ({
  profile,
  activeView,
  onChangeView,
  selectedCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <aside
      className="w-full lg:w-76 shrink-0 border-b lg:border-b-0 lg:border-r p-6 flex flex-col justify-between gap-8 transition-colors"
      style={{
        backgroundColor: 'var(--tone-100)',
        borderColor: 'var(--tone-200)',
      }}
    >
      <div className="space-y-8">
        {/* Marka Başlığı */}
        <button
          type="button"
          onClick={() => onChangeView('agenda')}
          className="flex items-center gap-3.5 text-left cursor-pointer group"
        >
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-sm transition-transform group-hover:scale-105"
            style={{ backgroundColor: 'var(--tone-600)' }}
          >
            P
          </div>
          <div>
            <h1 className="font-bold text-2xl tracking-tight leading-none">
              Planar
            </h1>
            <span className="text-sm opacity-65 mt-1 block">
              Elektronik Ajanda
            </span>
          </div>
        </button>

        {/* Çalışma Alanı Sayfaları */}
        <nav className="space-y-1.5">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider opacity-55 mb-2.5">
            Sayfalar
          </p>
          {CATEGORIES.map((category) => {
            const isSelected =
              activeView === 'agenda' && selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onSelectCategory(category);
                  onChangeView('agenda');
                }}
                className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--tone-200)'
                    : 'transparent',
                  color: 'var(--tone-900)',
                }}
              >
                <span>{category}</span>
                <span
                  className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--tone-600)'
                      : 'var(--tone-200)',
                    color: isSelected ? '#ffffff' : 'var(--tone-900)',
                  }}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Alt Köşe: Profil & Tema Ekranı Tetikleyicisi */}
      <button
        type="button"
        onClick={() =>
          onChangeView(activeView === 'profile' ? 'agenda' : 'profile')
        }
        className="w-full rounded-2xl p-4 border flex items-center justify-between gap-3 text-left transition-all cursor-pointer hover:opacity-95"
        style={{
          backgroundColor:
            activeView === 'profile' ? 'var(--tone-200)' : 'var(--tone-50)',
          borderColor:
            activeView === 'profile' ? 'var(--tone-500)' : 'var(--tone-200)',
        }}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center font-semibold text-base text-white shrink-0"
            style={{ backgroundColor: 'var(--tone-600)' }}
          >
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-base truncate">{profile.name}</p>
            <p className="text-xs opacity-70 truncate mt-0.5">Profil & Tema</p>
          </div>
        </div>
        <span
          className="w-4 h-4 rounded-full shrink-0 ring-2 ring-white"
          style={{ backgroundColor: 'var(--tone-500)' }}
        />
      </button>
    </aside>
  );
};