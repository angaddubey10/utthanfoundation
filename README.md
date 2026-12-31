# Utthan Foundation Website

A responsive website for Utthan Foundation’s education and guidance programmes.

## Features

- **One-on-One Mentorship** - Students work with the same volunteer mentor on career goals over several months
- **Career Guidance Workshop** - A free, 60-minute college workshop exploring entry-level roles
- **Build Your AI Skills** - Interactive group sessions where learners share questions, try AI tools together and compare results with guidance from an AI expert
- **Community Education Centre** - In-person evening learning support for schoolchildren whose families cannot afford private tuition
- **Careers** - Current openings with role details and a direct application form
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

The homepage previews each initiative with a linked title, its illustration and a short description.
`/programmes/` is the directory for comparing
who each programme is for and what it covers. Directory cards lead with the programme title.
Detail pages open with the full-width title and programme illustration.
Section headings sit beside the text on desktop and above it on mobile.
The breadcrumb links back to the directory. These views and the footer share `src/data/programmes.ts`.
Each programme offers Email and WhatsApp next to its enquiry instructions and again
for its separate volunteer action below the card. The homepage contact area offers
the same two options for general enquiries. All email links prefill
`contact@utthanfoundation.org` as To and `hello.utthanfoundation@gmail.com` as Cc.
Both addresses are shown in that order and open the visitor's email app.
The shared Call / WhatsApp number is click-to-call.
The full-width “Follow us” row pairs platform icons with text links to the same profiles as the footer.

- `/programmes/one-on-one-mentorship/`
- `/programmes/career-guidance-workshop/`
- `/programmes/ai-upskilling/`
- `/programmes/tuition-center/`

The Vite build emits a directory index with its own title, description and sharing
metadata for each route, so direct links and refreshes work on GitHub Pages without
rewrites. The former `one-to-one-mentorship`, `career-guidance`, `ai-upskilling-and-practical-applications`
and `tuition-centre` paths under `/programmes/`, as well as previous
`/#/programmes/<slug>` links, redirect to the corresponding current URL. Existing
homepage anchors (`/#home`, `/#about`, `/#programs`, `/#contact`) remain available.

Email opens a Gmail draft on desktop. On mobile it opens the device’s email app,
with a Gmail-in-browser fallback. WhatsApp opens WhatsApp Web on desktop and uses
`wa.me` on mobile to hand off to the app when available. Both channels prefill
an editable message for the selected action, such as hosting a college workshop or
volunteering as a speaker. Nothing is sent until the visitor presses Send.
WhatsApp and click-to-call links share the public number in `src/data/contact.ts`.
The Email button uses [Google’s multicolour Gmail icon](https://www.gstatic.com/images/branding/product/2x/gmail_2020q4_48dp.png), served locally. The WhatsApp button uses the WhatsApp mark from Simple Icons via `react-icons`.

Programme artwork in `public/images/programmes` consists of optimised, AI-generated
illustrations of intended learning settings, not photographs of Foundation events.
The existing Foundation logo is unchanged.

The About section presents Vision before Mission, with generated concept illustrations
in `public/images/about` and the existing explanatory copy.
Homepage order: Hero, About with Vision and Mission, Programmes, Core Values, then Contact.

## Careers page

`/careers/` lists the College Partnerships Associate and Events Coordinator - College
Events openings, with part-time pay of INR 8,000-15,000/month gross for
15-20 hours/week and negotiable full-time pay,
responsibilities, requirements and the same application form. A left-hand list selects
the role shown in the right-hand details pane, with the first opening selected on
landing. Each role has its own URL; the list stacks above the details on mobile.
Role links support direct sharing, refresh and browser back/forward navigation.
The Careers page is linked from the main navigation and footer.
Its breadcrumbs and compact "Join us to make a difference" banner stay together
below the main navigation while scrolling; the desktop openings list sits below them.
On viewports 500px high or shorter, both scroll normally so the pinned content does
not crowd the job details in landscape or zoomed views.

- `/careers/college-partnerships-associate/`
- `/careers/events-coordinator/`

Previous `/careers/#<role-slug>` links redirect to the corresponding role page.

Job details and page metadata live in `src/data/careers.ts`. The Vite build emits
directory indexes for `/careers/` and each role, with their own title, description,
canonical URL and sharing metadata, so direct links and refreshes work on GitHub Pages.
Each role's `metaDescription` summarises the vacancy rather than its programme.

The application form is managed separately. Keep its description, availability
questions and pay wording aligned with both roles before promoting the vacancies,
and include a role-preference question so applicants can identify their interest.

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
- [Email, WhatsApp or call Utthan Foundation](https://utthanfoundation.org/#contact): contact@utthanfoundation.org · +91 76180 58814
- Website: https://utthanfoundation.org/

---

Built with ❤️ for Utthan Foundation
