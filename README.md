# Hotel Baidyanatham Inn — Official Website

A premium, responsive, mobile-first hospitality website for **Hotel Baidyanatham Inn**, located on **Jalsar Road, Deoghar, Jharkhand, India**.

> **Atithi Devo Bhava – A Warm Welcome to Our Hotel!**

---

## Overview & Scope

This is an informational and marketing website designed to showcase the hotel's rooms, facilities, in-house restaurant (**Sai Shivam – The Flavour Hub**), photo gallery, and location, while making it effortless for guests to contact reception via phone, WhatsApp, or enquiry form.

**Intentional Scope Boundaries:**
- No online booking engine, room availability calendar, or payment gateway.
- Enquiries are handled directly via:
  - **Reception Phone:** `+91 99422 88364` (`tel:+919942288364`)
  - **WhatsApp Enquiry:** `https://wa.me/919942288364`
  - **Contact Enquiry Form:** `/contact` (backed by `/api/contact` via SMTP)
  - **Google Maps Directions:** Embedded map + direct Google Maps link

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + custom `WhatsAppIcon`
- **Email Delivery:** Nodemailer (`/api/contact`)
- **Fonts:** Cormorant Garamond (headings) & Plus Jakarta Sans (body) via `next/font/google`

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Homepage with reception hero, hospitality intro, rooms preview, 4-group facilities, *Sai Shivam – The Flavour Hub* dining section, gallery preview, and Google Maps location |
| `/about` | Hotel philosophy, family hospitality, and in-house restaurant introduction |
| `/rooms` | Image-led showcase of guest rooms with direct reception enquiry CTAs |
| `/facilities` | Four facility sections: Rooms & Amenities, Dining & Refreshments, Travel & Transportation, Special Services & Safety |
| `/gallery` | Filterable photo grid with full-screen lightbox (keyboard & arrow navigation) |
| `/contact` | Reception phone, WhatsApp link, enquiry form, hotel signage photo, and Google Maps embed/directions |
| `/privacy-policy` | Privacy policy for website visitors and enquiry submissions |
| `/sitemap.xml` | Auto-generated XML sitemap |
| `/robots.txt` | Search engine crawl rules |

---

## Project Structure

```text
src/
  app/
    about/page.tsx
    api/contact/route.ts
    contact/page.tsx
    facilities/page.tsx
    gallery/page.tsx
    privacy-policy/page.tsx
    rooms/page.tsx
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    contact/ContactForm.tsx
    gallery/GalleryClient.tsx
    layout/Header.tsx
    layout/Footer.tsx
    ui/ContactActions.tsx
    ui/MotionPrimitives.tsx
    ui/WhatsAppFloat.tsx
    ui/WhatsAppIcon.tsx
  config/
    facilities.ts
    gallery.ts
    hotel.ts
    navigation.ts
  lib/
    utils.ts

public/
  branding/
    hotel-logo.jpeg
  hotel/
    entrance/hotel_reception.jpeg
    lobby/Hotel_lobby.jpeg
    restaurant/restaurant.jpeg
    rooms/hotel_room1.jpeg ... hotel_room4.jpeg
    signage/hotel_frontBoard.jpeg
```

---

## Configuration

All hotel details and content are centralized under `src/config/`:

- **`src/config/hotel.ts`**: Hotel name, tagline, address, `receptionPhone`, `whatsappNumber`, `whatsappEnabled`, restaurant details, and branding image paths.
- **`src/config/navigation.ts`**: Header and footer navigation links.
- **`src/config/facilities.ts`**: Four facility groups; individual items can be toggled via `published: true | false`.
- **`src/config/gallery.ts`**: Gallery images, alt text, and categories.

### Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO metadata, sitemap, and Open Graph |
| `NEXT_PUBLIC_HOTEL_EMAIL` | Optional public email displayed on the Contact page |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP server settings for `/api/contact` |
| `SMTP_USER`, `SMTP_PASS` | SMTP authentication credentials |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Recipient and sender addresses for contact form submissions |

> If SMTP variables are not configured, `/api/contact` returns HTTP `503` with a message prompting the visitor to call reception directly.

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Typecheck & lint:**
   ```bash
   npm run typecheck
   npm run lint
   ```

4. **Production build & start:**
   ```bash
   npm run build
   npm run start
   ```

*(Avoid running `npm run build` while `npm run dev` is active in the same directory, as both write to `.next/`.)*

---

## Deployment

The project is ready for **Vercel** or any Node.js hosting platform:
1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example` in the Vercel project settings.
4. Deploy.
