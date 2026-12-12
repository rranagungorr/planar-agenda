import React, { useEffect, useMemo, useState } from 'react';
import { AgendaCard } from '../components/AgendaCard';
import { AgendaForm } from '../components/AgendaForm';
import { ProfileView } from '../components/ProfileView';
import { Sidebar } from '../components/Sidebar';
import type {
  AgendaCategory,
  AgendaItem,
  UserProfile,
} from '../interfaces/Agenda';

const STORAGE_ITEMS_KEY = 'planar_agenda_items_v2';
const STORAGE_PROFILE_KEY = 'planar_user_profile_v2';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Rana Güngör',
  role: 'Yazılım Mühendisi',
  theme: 'ocean',
};

const INITIAL_ITEMS: AgendaItem[] = [
  {
    id: '1',
    title: 'Planar Elektronik Ajanda Arayüzünü Tamamla',
    content:
      'Kategori filtreleri, tam ekran profil görünümü ve tarayıcı veri kalıcılığını doğrula.',
    category: 'İş & Eğitim',
    priority: 'high',
    date: '2026-12-11',
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Haftalık Çalışma Planını Gözden Geçir',
    content:
      'Frontend ve Veritabanı proje teslimlerini takvime işle ve kontrol listesini güncelle.',
    category: 'Günlük Plan',
    priority: 'medium',
    date: '2026-12-12',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Okuma & İlham Notları',
    content:
      'Modern arayüz tasarımında sade tipografi, okunaklılık ve monokrom renk uyumu.',
    category: 'Kişisel Notlar',
    priority: 'low',
    date: '2026-12-13',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Teknik Mülakat & Portföy Hazırlığı',
    content:
      'GitHub projelerinin README dokümantasyonlarını düzenle ve canlı demoları test et.',
    category: 'İş & Eğitim',
    priority: 'high',
    date: '2026-12-14',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Hafta Sonu Dinlenme ve Rutin Planı',
    content:
      'Sabah yürüyüşü, kahve molası ve gelecek haftanın öncelikli hedeflerini belirleme.',
    category: 'Günlük Plan',
    priority: 'low',
    date: '2026-12-15',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Yeni Teknolojiler Araştırma Listesi',
    content:
      'React performans optimizasyonu ve modern CSS değişken mimarileri üzerine notlar.',
    category: 'Kişisel Notlar',
    priority: 'medium',
    date: '2026-12-16',
    completed: true,
    createdAt: new Date().toISOString(),
  },
];

export const AgendaPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_PROFILE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [items, setItems] = useState<AgendaItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_ITEMS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [activeView, setActiveView] = useState<'agenda' | 'profile'>('agenda');
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | AgendaCategory>('Tümü');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingItem, setEditingItem] = useState<AgendaItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', profile.theme);
    localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
  }, [items]);

  const counts = useMemo(() => {
    return {
      Tümü: items.length,
      'Günlük Plan': items.filter((i) => i.category === 'Günlük Plan').length,
      'İş & Eğitim': items.filter((i) => i.category === 'İş & Eğitim').length,
      'Kişisel Notlar': items.filter((i) => i.category === 'Kişisel Notlar').length,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' ? item.completed : !item.completed);
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [items, selectedCategory, statusFilter, searchQuery]);

  const handleSaveItem = (
    data: Omit<AgendaItem, 'id' | 'createdAt'>,
    existingId?: string
  ) => {
    if (existingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...item, ...data } : item
        )
      );
      setEditingItem(null);
    } else {
      const newItem: AgendaItem = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => [newItem, ...prev]);
    }
  };

  const handleToggleComplete = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (editingItem?.id === id) {
      setEditingItem(null);
    }
  };

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar
        profile={profile}
        activeView={activeView}
        onChangeView={setActiveView}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        counts={counts}
      />

      <main className="flex-1 p-6 sm:p-8 lg:p-10">
        {activeView === 'profile' ? (
          <ProfileView
            profile={profile}
            onUpdateProfile={setProfile}
            onBackToAgenda={() => setActiveView('agenda')}
          />
        ) : (
          <div className="max-w-7xl mx-auto w-full space-y-7">
            {/* Üst Karşılama & Özet İstatistikler */}
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider opacity-60 font-semibold">
                  Çalışma Alanı / {selectedCategory}
                </p>
                <h2 className="text-3xl font-bold tracking-tight mt-1">
                  Merhaba, {profile.name.split(' ')[0]}
                </h2>
              </div>

              <div className="flex items-center gap-3.5">
                <div
                  className="px-5 py-3 rounded-2xl border text-center min-w-26"
                  style={{
                    backgroundColor: 'var(--tone-100)',
                    borderColor: 'var(--tone-200)',
                  }}
                >
                  <p className="text-2xl font-bold leading-none">{items.length}</p>
                  <span className="text-xs opacity-75 mt-1 block">Toplam</span>
                </div>
                <div
                  className="px-5 py-3 rounded-2xl border text-center min-w-26"
                  style={{
                    backgroundColor: 'var(--tone-100)',
                    borderColor: 'var(--tone-200)',
                  }}
                >
                  <p className="text-2xl font-bold leading-none">{completedCount}</p>
                  <span className="text-xs opacity-75 mt-1 block">Tamamlanan</span>
                </div>
                <div
                  className="px-5 py-3 rounded-2xl border text-center min-w-26"
                  style={{
                    backgroundColor: 'var(--tone-100)',
                    borderColor: 'var(--tone-200)',
                  }}
                >
                  <p className="text-2xl font-bold leading-none">
                    {items.length - completedCount}
                  </p>
                  <span className="text-xs opacity-75 mt-1 block">Bekleyen</span>
                </div>
              </div>
            </header>

            {/* Ekleme & Güncelleme Formu */}
            <AgendaForm
              editingItem={editingItem}
              onSave={handleSaveItem}
              onCancelEdit={() => setEditingItem(null)}
            />

            {/* Arama ve Durum Filtresi */}
            <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ajandada ara (başlık veya not içeriği)..."
                className="flex-1 px-4 py-2.5 rounded-xl border text-base outline-none"
                style={{
                  backgroundColor: 'var(--tone-100)',
                  borderColor: 'var(--tone-200)',
                }}
              />

              <div
                className="inline-flex rounded-xl p-1 border"
                style={{
                  backgroundColor: 'var(--tone-100)',
                  borderColor: 'var(--tone-200)',
                }}
              >
                {(
                  [
                    { key: 'all', label: 'Tümü' },
                    { key: 'active', label: 'Devam Eden' },
                    { key: 'completed', label: 'Tamamlanan' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor:
                        statusFilter === tab.key ? 'var(--tone-600)' : 'transparent',
                      color: statusFilter === tab.key ? '#ffffff' : 'var(--tone-900)',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Kayıt Listesi (Geniş Ekranlarda 2 Sütunlu Grid) */}
            <section>
              {filteredItems.length === 0 ? (
                <div
                  className="rounded-2xl border border-dashed p-12 text-center space-y-1.5"
                  style={{
                    backgroundColor: 'var(--tone-100)',
                    borderColor: 'var(--tone-300)',
                  }}
                >
                  <p className="font-semibold text-base">
                    Bu kriterlere uygun ajanda kaydı bulunamadı.
                  </p>
                  <p className="text-sm opacity-70">
                    Yukarıdaki formdan yeni bir kayıt ekleyebilir veya filtreleri temizleyebilirsiniz.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {filteredItems.map((item) => (
                    <AgendaCard
                      key={item.id}
                      item={item}
                      onToggleComplete={handleToggleComplete}
                      onEdit={setEditingItem}
                      onDelete={handleDeleteItem}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};