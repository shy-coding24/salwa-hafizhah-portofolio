# Salwa Hafizhah Y - Portfolio Website

A modern, professional portfolio website for a Fresh Graduate / Junior Web Developer built with Next.js, featuring bilingual support (Indonesian & English) and a sleek black and dark purple design.

## Features

- **Modern Design**: Clean, professional interface with black and dark purple color scheme
- **Bilingual Support**: Switch between Indonesian and English with a single click
- **Responsive Layout**: Optimized for all devices from mobile to desktop
- **Smooth Animations**: Subtle hover effects and scroll animations
- **Complete Sections**:
  - Hero with animated introduction
  - About Me with highlights
  - Skills showcase organized by category
  - Projects portfolio with demo links
  - Education & Experience timeline
  - Certificates grid
  - Contact form with Supabase integration
- **Database Integration**: Contact form submissions are stored securely in Supabase
- **Downloadable CV**: One-click CV download functionality
- **SEO Optimized**: Proper meta tags and semantic HTML

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: Supabase
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Environment variables are already configured in `.env`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
project/
├── app/
│   ├── layout.tsx          # Root layout with LanguageProvider
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Navbar.tsx          # Navigation bar with language toggle
│   ├── Footer.tsx          # Footer with social links
│   ├── SectionWrapper.tsx  # Reusable section container
│   └── sections/           # Individual page sections
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Education.tsx
│       ├── Certificates.tsx
│       └── Contact.tsx
├── contexts/
│   └── LanguageContext.tsx # Bilingual support context
├── lib/
│   ├── supabase.ts         # Supabase client configuration
│   ├── translations.ts     # Translation strings
│   └── utils.ts            # Utility functions
└── public/
    └── cv-salwa-hafizhah.pdf  # CV file for download
```

## Customization

### Update Personal Information

1. **Translations**: Edit `lib/translations.ts` to update all text content
2. **Colors**: Modify Tailwind theme in `tailwind.config.ts`
3. **CV**: Replace `public/cv-salwa-hafizhah.pdf` with your actual CV
4. **Social Links**: Update links in `components/Footer.tsx`
5. **Projects**: Modify project data in `lib/translations.ts`

### Database Schema

The contact form uses Supabase with the following table:

```sql
contact_messages (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
)
```

## Features in Detail

### Bilingual Support

The website supports Indonesian and English languages with a toggle in the navigation bar. The language preference is stored in localStorage.

### Contact Form

Contact form submissions are securely stored in Supabase. The form includes:
- Client-side validation
- Loading states
- Success/error feedback
- Email notifications (can be configured via Supabase triggers)

### Responsive Design

The website is fully responsive with breakpoints for:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Animations

Custom CSS animations include:
- Fade in effects
- Slide up animations
- Hover transitions
- Smooth scroll behavior

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Blog section with MDX support
- Dark mode toggle (currently fixed dark theme)
- Admin dashboard for managing content
- CMS integration for easy content updates
- Analytics integration
- Multi-language support beyond English and Indonesian

## License

This project is open source and available under the MIT License.

## Contact

For any inquiries or opportunities, please use the contact form on the website or reach out via:

- Email: salwahafizhah@email.com
- LinkedIn: [linkedin.com/in/salwahafizhah](https://linkedin.com/in/salwahafizhah)
- GitHub: [github.com/salwahafizhah](https://github.com/salwahafizhah)

---

Built with ❤️ using Next.js and Supabase
