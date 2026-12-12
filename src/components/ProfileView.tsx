import React, { useState } from 'react';
import type {
  ThemeKey,
  ThemeOption,
  UserProfile,
} from '../interfaces/Agenda';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onBackToAgenda: () => void;
}

const THEME_OPTIONS: ThemeOption[] = [
  { key: 'sand', label: 'Sıcak Kum', swatch: '#9e825c' },
  { key: 'sage', label: 'Adaçayı', swatch: '#568265' },
  { key: 'rose', label: 'Gül Kurusu', swatch: '#a85d72' },
  { key: 'lavender', label: 'Lavanta', swatch: '#7563a8' },
  { key: 'ocean', label: 'Okyanus', swatch: '#497999' },
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onUpdateProfile,
  onBackToAgenda,
}) => {
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: name.trim() || 'Rana Güngör',
      role: role.trim() || 'Yazılım Mühendisi',
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleThemeSelect = (theme: ThemeKey) => {
    onUpdateProfile({ ...profile, theme });
  };

  return (
    <div className="max-w-3xl mx-auto w-full space-y-8 py-2">
      {/* Üst Başlık & Ajandaya Dön Butonu */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider opacity-60 font-semibold">
            Hesap & Görünüm
          </p>
          <h2 className="text-2xl font-bold tracking-tight mt-0.5">
            Profil ve Tema Ayarları
          </h2>
        </div>

        <button
          type="button"
          onClick={onBackToAgenda}
          className="px-4 py-2 rounded-xl border text-sm font-medium self-start sm:self-auto hover:opacity-85 transition-opacity cursor-pointer"
          style={{
            backgroundColor: 'var(--tone-100)',
            borderColor: 'var(--tone-300)',
          }}
        >
          ← Ajandaya Dön
        </button>
      </div>

      {/* Kullanıcı Bilgileri Kartı */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border p-6 space-y-5 shadow-xs"
        style={{
          backgroundColor: 'var(--tone-100)',
          borderColor: 'var(--tone-200)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-sm shrink-0"
            style={{ backgroundColor: 'var(--tone-600)' }}
          >
            {(name || profile.name).charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-lg">Kullanıcı Bilgileri</h3>
            <p className="text-xs opacity-70">
              Çalışma alanınızda görünen adınızı ve unvanınızı güncelleyin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium opacity-80 block">
              Ad Soyad
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--tone-50)',
                borderColor: 'var(--tone-300)',
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium opacity-80 block">
              Unvan / Rol
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--tone-50)',
                borderColor: 'var(--tone-300)',
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedNotice ? (
            <span className="text-xs font-medium opacity-85">
              ✓ Profil bilgileri kaydedildi.
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
            style={{ backgroundColor: 'var(--tone-600)' }}
          >
            Bilgileri Kaydet
          </button>
        </div>
      </form>

      {/* Tema Seçimi Kartı */}
      <section
        className="rounded-2xl border p-6 space-y-4 shadow-xs"
        style={{
          backgroundColor: 'var(--tone-100)',
          borderColor: 'var(--tone-200)',
        }}
      >
        <div>
          <h3 className="font-semibold text-lg">Tema</h3>
          <p className="text-xs opacity-70 mt-0.5">
            Seçtiğiniz renge göre tüm çalışma alanı otomatik uyarlanır.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          {THEME_OPTIONS.map((opt) => {
            const isSelected = profile.theme === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleThemeSelect(opt.key)}
                className="p-3.5 rounded-xl border flex flex-col items-center gap-2.5 transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--tone-200)'
                    : 'var(--tone-50)',
                  borderColor: isSelected
                    ? 'var(--tone-600)'
                    : 'var(--tone-200)',
                }}
              >
                <span
                  className="w-9 h-9 rounded-full shadow-xs"
                  style={{ backgroundColor: opt.swatch }}
                />
                <span className="text-xs font-semibold">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};