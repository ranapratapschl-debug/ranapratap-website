# Rana Pratap Higher Secondary School — Website

Premium school website built with Next.js 16, Tailwind CSS v4 and Lucide React.

---

## Quick Start

```bash
# 1. Generate photo gallery (copy photos + create manifest)
node scripts/generate-gallery.js

# 2. Set admin token in .env.local
# Edit .env.local and change ADMIN_TOKEN

# 3. Start development server
npm run dev
# → http://localhost:3000

# 4. Build for production
npm run build
npm run start
```

---

## Pages

| URL | Page |
|---|---|
| `/` | Homepage |
| `/about` | About the School |
| `/notice-board` | Notice Board |
| `/founder-message` | Founder's Message |
| `/principal-message` | Principal's Message |
| `/gallery` | Photo Gallery (462 photos) |
| `/fee-structure` | Fee Structure |
| `/admission` | Online Admission Enquiry |
| `/contact` | Contact Us |
| `/facilities` | School Facilities |
| `/meditation` | Meditation Centre & Wellness |
| `/ramayana` | Ramayana & Indian Heritage |
| `/admin` | Admin Dashboard |

---

## Admin Panel

Visit `/admin` and enter the ADMIN_TOKEN from `.env.local` to access the dashboard.

The dashboard shows all admission enquiries stored in `data/enquiries.json`.

---

## Customisation Guide

### School Information
Edit `lib/data.ts`:
- `SCHOOL_INFO` — name, address, phone, email, social links
- `NOTICES` — notice board entries
- `FEE_STRUCTURE` — class-wise fees
- `FACILITIES` — facility list
- `TESTIMONIALS` — parent testimonials
- `SCHOOL_TIMELINE` — school history

### Founder & Principal Messages
Edit the page files directly:
- `app/founder-message/page.tsx`
- `app/principal-message/page.tsx`

Replace all `[Placeholder]` text with actual content.

### Photos
1. Place photos in `C:\Ranapratap\photos\` (organise in subfolders by event)
2. Run `node scripts/generate-gallery.js` to copy and rebuild manifest
3. The gallery page automatically reads from `public/gallery-manifest.json`

### Google Maps
In `lib/data.ts`, update `SCHOOL_INFO.mapsEmbed` with your actual Google Maps embed URL.

---

## Colour Palette

| Name | Hex |
|---|---|
| Deep Royal Navy | `#142B4A` |
| Saffron | `#E99A35` |
| Warm Cream | `#FAF7F0` |
| Forest Green | `#315C46` |
| Charcoal | `#252B32` |

---

## Technology Stack

- **Frontend:** Next.js 16 App Router
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Images:** Next.js Image Optimisation + Sharp
- **Data:** JSON file storage (enquiries), TypeScript data files

---

## Security Notes

- Change `ADMIN_TOKEN` in `.env.local` before going live.
- For production, replace the file-based enquiry storage with a proper database.
- Add rate limiting to the `/api/admission` route before deployment.
