# PC Gamer Shop - React E-commerce

A modern React e-commerce application for PC gaming components, built with React 18 and Tailwind CSS.

## Project Structure

```
pc-gamer-shop/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── AdminLoginModal.jsx
│   │   ├── CartSidebar.jsx
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   ├── Notification.jsx
│   │   ├── ProductCard.jsx
│   │   └── WishlistSidebar.jsx
│   ├── pages/              # Page components
│   │   ├── AdminDashboard.jsx
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── WishlistPage.jsx
│   ├── context/            # React Context
│   │   └── AppContext.js   # Global state management
│   ├── hooks/              # Custom React hooks
│   │   └── useApp.js       # Hook to access AppContext
│   ├── constants/          # Constants and data
│   │   └── index.js        # Categories, products, admin credentials
│   ├── App.jsx             # Main App component
│   ├── App.css             # Global styles and Tailwind imports
│   └── main.jsx            # React entry point
├── package.json
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## Features

- 🛍️ Product catalog with categories
- 🛒 Shopping cart functionality
- ❤️ Wishlist/Favorites
- 👤 User authentication
- 🔐 Admin dashboard
- 📱 Responsive design
- 🎨 Modern cyberpunk UI with Tailwind CSS

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Context API** - State management

## Key Files

- `src/context/AppContext.js` - Global state management
- `src/constants/index.js` - Product data and configuration
- `src/components/` - Reusable components
- `src/pages/` - Page-level components

## Admin Access

Default admin credentials:
- Username: `alex`
- Password: `alex`

Access admin login from the footer.

