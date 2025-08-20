# 🚀 Modern Portfolio with Astro

A beautiful, performant, and feature-rich portfolio website built with Astro, React, and Tailwind CSS.

## ✨ Features

- **⚡ Lightning Fast**: Built with Astro for optimal performance
- **🎨 Modern Design**: Beautiful UI with smooth animations using Framer Motion
- **🌙 Dark Mode**: Automatic theme switching with system preference detection
- **📱 Responsive**: Fully responsive design that works on all devices
- **🔒 Secure**: Middleware implementation with rate limiting and security headers
- **📝 Blog System**: Full-featured blog with categories and filtering
- **📬 Contact Form**: Working contact form with API endpoints
- **🎯 SEO Optimized**: Meta tags, Open Graph, and structured data
- **♿ Accessible**: WCAG compliant with proper ARIA labels
- **🚀 View Transitions**: Smooth page transitions for better UX

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build)
- **UI Library**: [React](https://reactjs.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Animations**: [Framer Motion](https://www.framer.com/motion)
- **Deployment**: [Node.js](https://nodejs.org) adapter for SSR
- **Language**: TypeScript

## 📦 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── Navigation.astro
│   │   ├── Footer.astro
│   │   └── ...
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects.astro
│   │   ├── blog.astro
│   │   ├── contact.astro
│   │   ├── 404.astro
│   │   └── api/
│   │       ├── contact.ts
│   │       └── newsletter.ts
│   └── middleware.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17.1 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:4321`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Colors

Edit the color palette in `tailwind.config.mjs`:

```js
colors: {
  primary: {
    // Your primary color shades
  },
  secondary: {
    // Your secondary color shades
  }
}
```

### Content

Update your personal information in the components:
- `src/components/Hero.tsx` - Hero section content
- `src/components/Footer.astro` - Social links and footer info
- `src/pages/about.astro` - About page content
- `src/pages/contact.astro` - Contact information

## 🔧 Middleware Features

The middleware (`src/middleware.ts`) provides:

- **Rate Limiting**: 100 requests per minute per IP
- **Security Headers**: XSS protection, frame options, CSP
- **Request Logging**: Logs all incoming requests
- **Performance Monitoring**: Tracks response times

## 📝 API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  - Body: `{ name, email, subject, message }`

### Newsletter
- **POST** `/api/newsletter` - Subscribe to newsletter
  - Body: `{ email }`
- **GET** `/api/newsletter` - Get subscriber count (admin)

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### Deploy to Node.js Server

1. Build the project:
```bash
npm run build
```

2. Start the server:
```bash
node ./dist/server/entry.mjs
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/portfolio/issues).

## 👨‍💻 Author

**Your Name**

- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourname)

## 🌟 Show your support

Give a ⭐️ if you like this project!

---

Built with ❤️ using [Astro](https://astro.build)