# Utthan Foundation Website

A responsive website for Utthan Foundation, with focused education and guidance initiatives in preparation.

## Features

- **One-to-One Mentorship** - Planned individual guidance from volunteer professionals
- **Career Guidance Workshop** - A planned, free 60-minute college workshop exploring software development and testing
- **AI Upskilling & Practical Applications** - Planned cross-subject, responsible AI learning
- **Tuition Centre** - Academic learning support centre in development
- 📱 **Fully Responsive** - Mobile-friendly design for all devices
- 🎨 **Modern UI** - Clean, accessible interface with smooth animations

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with animations
- **GitHub Pages** - Hosting

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/utthanfoundation.git
cd utthanfoundation
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Programme pages

The homepage previews all four initiatives. `/programmes/` is the directory for comparing
audiences, offers and current status. Directory cards lead with the title and status.
Detail pages show the full-width title, programme illustration and introduction in that
order on all screens. Subsequent section headings sit beside the text on desktop and above it on mobile.
The breadcrumb links back to the directory. These views and the footer share `src/data/programmes.ts`.
The Career Guidance Workshop hosting section keeps the college request button next to
the hosting instructions, with a speaker volunteer link below the card. General email and
phone enquiries remain available through the site's contact area.

- `/programmes/one-on-one-mentorship/`
- `/programmes/career-guidance-workshop/`
- `/programmes/ai-upskilling-and-practical-applications/`
- `/programmes/tuition-center/`

The Vite build emits a directory index with its own title, description and sharing
metadata for each route, so direct links and refreshes work on GitHub Pages without
rewrites. The former `one-to-one-mentorship`, `career-guidance`, `ai-upskilling`
and `tuition-centre` paths under `/programmes/`, as well as previous
`/#/programmes/<slug>` links, redirect to the corresponding current URL. Existing
homepage anchors (`/#home`, `/#about`, `/#programs`, `/#contact`) remain available.

Email links open Gmail in a new tab with the Foundation recipient,
subject and an editable body prefilled. Programme messages are specific to student
interest, volunteer roles, college/AI session requests or tuition enquiries. General
contact links use a website enquiry template. Templates include contact-detail
placeholders for name, phone/WhatsApp and one context-specific message; visitors
review and send the message themselves. Bracketed uppercase prompts identify what
to fill in; Gmail compose URLs prefill plain text, not rich-text bold formatting.
Links use Gmail's `tf=cm` prefilled compose view. Gmail controls the composer layout;
this may appear as a standalone page rather than an inbox dialog.
Gmail sign-in may be required; prefilled compose links may not work
in every mobile browser. There is no submission backend or confirmed booking.

Programme artwork in `public/images/programmes` consists of optimised, AI-generated
illustrations of intended learning settings, not photographs of Foundation events.
The existing Foundation logo is unchanged.

The About section presents Vision before Mission, with generated concept illustrations
in `public/images/about` and the existing explanatory copy.
Homepage order: Hero, About with Vision and Mission, Programmes, Core Values, then Contact.

## Deployment to GitHub Pages

This project is configured to automatically deploy to GitHub Pages when you push to the main branch.

### Setup Steps:

1. Go to your repository settings on GitHub
2. Navigate to **Pages** section
3. Under **Build and deployment**, select **Source: GitHub Actions**
4. Push your code to the main branch
5. The GitHub Action will automatically build and deploy your site

Your site will be available at: `https://yourusername.github.io/utthanfoundation/`

## Project Structure

```
utthanfoundation/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx/css       # Navigation bar
│   │   ├── Hero.tsx/css         # Hero section
│   │   ├── About.tsx/css        # About section
│   │   ├── Programs.tsx/css     # Programs showcase
│   │   ├── Impact.tsx/css       # Impact metrics
│   │   ├── Contact.tsx/css      # Contact form
│   │   └── Footer.tsx/css       # Footer
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── .github/workflows/          # GitHub Actions
└── package.json                # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run deploy` - Build and prepare for deployment

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact:
- Email: hello.utthanfoundation@gmail.com
- Website: [Coming Soon]

---

Built with ❤️ for Utthan Foundation
