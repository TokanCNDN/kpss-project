<<<<<<< HEAD
# 📚 KPSS Takip Uygulaması

KPSS'ye hazırlanan kullanıcıların ders ve konu ilerlemelerini takip edebilmesi amacıyla geliştirilmiş mobil çalışma takip uygulamasıdır.

Uygulama, Unity ve C# ile geliştirilmiş olup Node.js tabanlı REST API ve Turso (LibSQL) veritabanı ile haberleşmektedir.

## 🚀 Özellikler

- 📖 Derslerin dinamik olarak listelenmesi
- 📚 Derslere ait konuların görüntülenmesi
- ✅ Konu tamamlama ve tamamlanma durumunu takip etme
- 🔄 Tamamlanan konuları geri alma
- 📊 Ders bazlı ilerleme yüzdesi
- 📈 Tamamlanan ve kalan konu sayılarının gösterilmesi
- 📝 KPSS bilgi notlarının API üzerinden alınması
- 🎲 Rastgele bilgi notu gösterme
- 🔔 Belirlenen saatlerde otomatik bildirim gönderme
- 🎯 Bildirimlerde rastgele KPSS notları kullanma
- 📱 Android uyumlu mobil arayüz
- ☁️ REST API üzerinden merkezi veri yönetimi

## 🛠️ Kullanılan Teknolojiler

### Mobil Uygulama
- Unity
- C#
- TextMeshPro
- Unity UI
- UnityWebRequest
- Unity Mobile Notifications

### Backend
- Node.js
- Express.js
- REST API
- JSON

### Veritabanı
- Turso
- LibSQL

### Versiyon Kontrolü
- Git
- GitHub

## 🏗️ Proje Mimarisi

```text
┌─────────────────────┐
│    Unity Mobile     │
│       App           │
│      C# / UI        │
└──────────┬──────────┘
           │
           │ REST API
           ▼
┌─────────────────────┐
│    Node.js API      │
│     Express.js      │
└──────────┬──────────┘
           │
           │ SQL
           ▼
┌─────────────────────┐
│   Turso / LibSQL    │
│     Database        │
└─────────────────────┘


