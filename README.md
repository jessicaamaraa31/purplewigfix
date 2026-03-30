# PURPLEWIGFIX

A sleek, modern beauty salon website showcasing services and online booking. Built with Next.js, TypeScript, and CSS Modules.

## Description

PURPLEWIGFIX is a full-service beauty salon offering hair styling, nail care, skin treatments, lashes, and spa and wellness services. This static website drives online bookings and highlights the salon's offerings with a luxurious, inviting design.

## Prerequisites

- Node.js 18.x or later
- npm (included with Node.js)

## Installation

1. Clone or download this project.
2. Navigate to the project directory:
   ```
   cd purplewigfix
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Development

Run the development server:

```
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

Build for production:

```
npm run build
```

With `output: 'export'` configured, this generates a fully static site in the `out/` folder. You can deploy the contents of `out/` to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## File Structure

```
purplewigfix/
  app/
    layout.tsx          # Root layout with fonts, nav, footer
    page.tsx            # Home page
    globals.css         # Reset, CSS variables, base styles
    about/              # About page
    services/           # Services page
    contact/            # Contact page
    not-found.tsx       # 404 page
  components/
    Navbar/
    Footer/
    Hero/
    ServicesShowcase/
    AboutSummary/
    TestimonialsCarousel/
    CTABanner/
    ScrollToTop/
    ScrollReveal/
    MissionVision/
    TeamShowcase/
    SalonTimeline/
    StatsSection/
    ServiceCatalog/
    PromoSection/
    FAQAccordion/
    ImageGallery/
    BeforeAfterSlider/
    VideoEmbed/
    ContactForm/
    LocationHours/
    BookingScheduler/
    SupportInfo/
    CookieConsent/
    LanguageProvider/
  hooks/
    useScrollReveal.ts
  public/
  next.config.js
  package.json
  tsconfig.json
```

## Credits

- **Fonts:** [Google Fonts](https://fonts.google.com/) - Cormorant Garamond, Source Sans 3
- **Placeholder images:** [Picsum Photos](https://picsum.photos)
- **Hero video:** [Coverr](https://coverr.co)
- **Video embed:** [Vimeo](https://vimeo.com)

## Contact

- Phone: 0558473713
- Email: abenapurple66@gmail.com
