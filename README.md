# Online Rann Utsav - Futuristic Web Experience

A fully responsive, modern, and visually stunning multi-page website for the Online Rann Utsav. Built with Next.js 15+, Tailwind CSS v4, and Framer Motion.

## 🚀 Technologies Used
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Docker & Docker Compose

## 📁 Project Structure
```
/src
  /app
    /about          - About Us Page
    /accommodation  - Luxury Stay Details
    /packages       - Tour Packages (1N/2D, 2N/3D, etc.)
    /things-to-do   - Activities & Adventure
    /gallery        - Visual Journey (Filtered Grid)
    /gujarat-tours  - Extension Tours
    /contact        - Contact & Enquiry
    layout.tsx      - Global Layout & ThemeProvider
    page.tsx        - Home Page
```

## 🛠️ Setup & Installation

### Option 1: Using Docker (Recommended)
Build and run the entire stack with a single command:
```bash
docker compose up --build
```
The site will be available at [http://localhost:3000](http://localhost:3000).

### Option 2: Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```

## ✨ Features
- ✅ **Fixed Hydration Errors**: Optimized for SSR with Next.js 15.
- ✅ **Manual Dark/Light Toggle**: Seamless theme switching with persistent state.
- ✅ **Dynamic Itineraries**: Shared components for detailed package views.
- ✅ **Mobile-First Design**: Fully responsive across all devices.
- ✅ **Production Ready**: Multi-stage Docker build for optimized image size.

## 🎨 AI Assets & Prompts
- **Hero Concept**: Cinematic white desert with futuristic geodesic domes.
- **Tone**: Professional, user-centric, and evocative.
- **Color Palette**: Royal Gold (`#c9933f`), Slate Grey, and Glassy White.
