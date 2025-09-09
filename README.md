# AL IMDAD TRAVELS - Hajj & Umrah Website

A modern, responsive website for AL IMDAD TRAVELS, specializing in Hajj, Umrah, and travel services. Built with React, TypeScript, Tailwind CSS, and Shadcn/ui components.

## 🌟 Features

### ✨ Design & User Experience
- **Golden Islamic Theme**: Consistent golden color scheme throughout the website
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

### 🚀 Functionality
- **Interactive Booking System**: Multi-tab booking forms for Hajj, Umrah, flights, and tours
- **Contact Forms**: Functional contact forms with validation and success notifications
- **WhatsApp Integration**: Direct WhatsApp contact buttons with pre-filled messages
- **Social Media Links**: Integrated social media profiles
- **Mobile Navigation**: Collapsible mobile menu with dropdown support

### 📱 Mobile Optimized
- **Touch-Friendly**: Large buttons and touch targets for mobile users
- **Mobile-First Design**: Optimized layouts for mobile devices
- **Fast Loading**: Optimized images and assets for mobile networks
- **PWA Ready**: Progressive Web App features for better mobile experience

### 🎨 Components
- **Hero Section**: Animated hero with video background and call-to-action buttons
- **Services Section**: Interactive service cards with pricing and features
- **Booking Section**: Multi-tab booking forms with real-time validation
- **Contact Page**: Comprehensive contact information and forms
- **About Page**: Company information, team details, and values
- **Header & Footer**: Consistent navigation and footer across all pages

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, CSS Modules
- **UI Components**: Shadcn/ui, Radix UI
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **State Management**: React Hooks
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Notifications**: Sonner, React Hot Toast

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd al-imdad-hajj-journeys-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🚀 Deployment to Hostinger

### Method 1: Direct Upload (Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload to Hostinger**
   - Log in to your Hostinger control panel
   - Navigate to File Manager
   - Go to `public_html` directory
   - Upload all contents from the `dist` folder
   - Ensure `index.html` is in the root directory

3. **Configure Domain**
   - Point your domain to the hosting
   - Wait for DNS propagation (up to 24 hours)

### Method 2: Git Deployment

1. **Connect Git Repository**
   - In Hostinger control panel, go to Git
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set output directory: `dist`

2. **Deploy**
   - Push changes to your repository
   - Hostinger will automatically build and deploy

### Method 3: FTP Upload

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload via FTP**
   - Use FTP client (FileZilla, WinSCP)
   - Connect to your Hostinger FTP
   - Upload contents of `dist` folder to `public_html`

## 📁 Project Structure

```
al-imdad-hajj-journeys-main/
├── public/
│   ├── videos/
│   │   └── hajj-bg.mp4
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/           # Shadcn/ui components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Footer.tsx    # Footer component
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── BookingSection.tsx
│   │   └── ChatBot.tsx
│   ├── pages/
│   │   ├── Index.tsx     # Home page
│   │   ├── Hajj.tsx      # Hajj packages
│   │   ├── Umrah.tsx     # Umrah packages
│   │   ├── Contact.tsx   # Contact page
│   │   ├── About.tsx     # About page
│   │   └── ...
│   ├── assets/           # Images and static assets
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## 🎨 Customization

### Colors
The website uses a golden Islamic theme. To customize colors:

1. **Primary Colors**: Edit `src/index.css` CSS variables
2. **Tailwind Colors**: Modify `tailwind.config.ts`
3. **Component Colors**: Update individual component styles

### Content
- **Text Content**: Edit component files in `src/components/` and `src/pages/`
- **Images**: Replace images in `src/assets/`
- **Videos**: Update video files in `public/videos/`

### Contact Information
Update contact details in:
- `src/components/Header.tsx`
- `src/pages/Contact.tsx`
- `src/components/Footer.tsx`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Mobile Optimization

The website is fully optimized for mobile devices:

- **Responsive Images**: Optimized for different screen sizes
- **Touch Interactions**: Large touch targets and swipe gestures
- **Fast Loading**: Optimized assets and lazy loading
- **Mobile Navigation**: Collapsible menu with smooth animations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support

For technical support or questions:
- Email: info@alimdadtravels.com
- Phone: +92 21 111 800 600
- Website: https://alimdadtravels.com

## 📄 License

This project is proprietary software developed for AL IMDAD TRAVELS.

## 🔄 Updates

To update the website:

1. **Development**
   ```bash
   git pull origin main
   npm install
   npm run dev
   ```

2. **Production**
   ```bash
   npm run build
   # Upload dist folder to Hostinger
   ```

---

**Built with ❤️ for AL IMDAD TRAVELS**
