# Paytm Clone - UI Project

A modern, responsive Paytm-style digital wallet app UI built with React, Vite, and Tailwind CSS. This is a frontend-only project showcasing a clean, professional UI design similar to the Paytm app.

## 🚀 Features

- **Login/Signup Page**: Clean authentication UI with mobile/email input and OTP verification mockup
- **Homepage**: 
  - User profile header with wallet balance
  - Quick action buttons (Send Money, Request Money, Transactions, Offers)
  - Service grid with 12+ services (Recharge, Bills, Tickets, etc.)
  - Special offers section with attractive banners
  - Promotional banners
- **Payment/Recharge Screen**: 
  - Amount input with quick select buttons
  - Multiple payment method selection
  - Transaction details
  - Success/Failure modals
- **Responsive Design**: Mobile-first approach, works on all screen sizes
- **Animations**: Smooth transitions and hover effects using Framer Motion
- **Modern UI**: Clean design with Paytm-style color scheme and gradients

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Navigation between screens
- **Framer Motion** - Animation library

## 📦 Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "wingsAi Assignment"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
paytm-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header component with wallet balance
│   │   └── ServiceCard.jsx     # Reusable service card component
│   ├── pages/
│   │   ├── Login.jsx           # Login/Signup page
│   │   ├── Homepage.jsx        # Main homepage with services
│   │   └── Payment.jsx         # Payment/Recharge screen
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Features Breakdown

### Login Page
- Mobile/Email input
- Password field (for login)
- OTP verification screen (mockup)
- Toggle between Login and Signup
- Smooth animations

### Homepage
- **Header Section**: 
  - User greeting
  - Wallet balance display
  - Notification and settings icons
- **Quick Actions**: 4 primary action buttons
- **Services Grid**: 12 service options arranged in a grid
- **Offers Section**: Attractive promotional offers
- **Festival Banner**: Eye-catching promotional banner

### Payment Screen
- Amount input with quick select buttons (₹100, ₹250, etc.)
- Payment method selection (Wallet, UPI, Card, Net Banking)
- Transaction details summary
- Success/Failure modal popups with animations

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to GitHub Pages

1. Install `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/paytm-clone",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 📸 Screenshots

_(Add screenshots of your app here after running it)_

## 🎯 Future Enhancements

- [ ] Add more service pages
- [ ] Implement form validation
- [ ] Add dark mode
- [ ] Add more animations
- [ ] Add transaction history page
- [ ] Implement state management (Redux/Context API)

## 📝 Notes

- This is a UI-only project with mock data
- No backend integration
- All transactions are simulated
- Payment success/failure is random (for demo purposes)

## 👨‍💻 Author

Created as a UI design showcase project.

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Coding! 🚀**


