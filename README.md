# Planar — Elektronik Ajanda & Çalışma Alanı

Planar, sade ve modern arayüz anlayışıyla geliştirilmiş, kullanıcı profiline bağlı **dinamik tema seçenekleri** sunan bir elektronik ajanda ve görev yönetim uygulamasıdır. Veriler tarayıcı üzerinde `localStorage` aracılığıyla kalıcı olarak saklanır.

## Kullanılan Teknolojiler

- **React 19 & TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (CSS değişkenleri tabanlı dinamik tema mimarisi)
- **LocalStorage API**

## Klasör Yapısı

```text
planar-agenda/
├── public/
├── screenshots/
│   ├── planar_agenda.png
│   ├── planar_agenda2.png
│   ├── planar_agenda3.png
│   ├── planar_agenda4.png
│   └── planar-profil-tema.png
├── src/
│   ├── components/
│   │   ├── AgendaCard.tsx     Ajanda kartı, tamamlama, düzenleme ve silme aksiyonları
│   │   ├── AgendaForm.tsx     Yeni kayıt ekleme ve mevcut kaydı güncelleme formu
│   │   ├── ProfileView.tsx    Tam ekran kullanıcı profili ve tema ayarları görünümü
│   │   └── Sidebar.tsx        Çalışma alanı sayfaları ve profil geçiş menüsü
│   ├── interfaces/
│   │   └── Agenda.ts          AgendaItem, UserProfile ve ThemeKey TypeScript tanımları
│   ├── pages/
│   │   └── AgendaPage.tsx     Ana çalışma alanı, kategori/durum filtreleme, arama ve CRUD yönetimi
│   ├── App.tsx
│   ├── index.css              Tema renk paleti değişkenleri (--tone-50..900)
│   └── main.tsx
├── index.html
├── package.json
└── README.md