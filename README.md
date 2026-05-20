# ClearCut AI - Premium AI Background Remover

ClearCut AI is a modern SaaS application that uses advanced AI to remove backgrounds from images instantly. Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **AI-Powered Removal**: Professional-grade background removal using remove.bg API.
- **Before/After Preview**: Interactive slider to compare the original image with the processed result.
- **Modern Dashboard**: Clean, intuitive interface with drag-and-drop upload.
- **History Tracking**: Keep track of your recently processed images.
- **Premium UI/UX**: Dark mode by default, glassmorphism, and smooth Framer Motion animations.
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop.

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API**: remove.bg API

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your remove.bg API key:
   ```env
   VITE_REMOVE_BG_API_KEY=your_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment

This app can be easily deployed to Vercel, Netlify, or any static hosting service.

1. Build the project:
   ```bash
   npm run build
   ```
2. Upload the `dist` folder to your hosting provider.
3. Ensure you add the `VITE_REMOVE_BG_API_KEY` environment variable in your hosting dashboard.

## 📄 License

MIT License.
