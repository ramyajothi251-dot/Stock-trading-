# 💹 SWINGR - Advanced Stock Trading Platform

## 📱 Mobile Trading App

SWINGR is a Progressive Web App (PWA) that allows you to trade stocks directly from your Android mobile device. Install it as a native app and start trading!

### 🚀 Features

✅ **Real-time Stock Prices** - Live market data with live updates
✅ **Buy & Sell Stocks** - Execute trades instantly
✅ **Portfolio Management** - Track your holdings and performance
✅ **Trade History** - View all your past transactions
✅ **Price Charts** - Technical analysis with interactive charts
✅ **Offline Support** - Use the app even without internet
✅ **Dark Theme** - Easy on the eyes for extended trading sessions
✅ **Mobile Optimized** - Perfect for Android devices
✅ **Installable** - Add to your home screen as a native app
✅ **Push Notifications** - Get alerts on price movements (coming soon)

### 📲 Installation on Android

#### Method 1: Install Directly (Recommended)
1. Open Chrome or any browser on your Android device
2. Navigate to your app's URL (e.g., `https://yourdomain.com/swingr-app`)
3. Tap the **menu button** (three dots) in the top-right corner
4. Select **"Install app"** or **"Add to Home screen"
5. Confirm the installation
6. The app will appear on your home screen
7. Tap to launch SWINGR anytime!

#### Method 2: Using Chrome Menu
1. Open the browser and go to the app URL
2. Tap **Menu (⋮)** → **"Install app"
3. Follow the prompts to install
4. Open from your home screen

### 🎮 How to Use

1. **Market Tab** - Browse all available stocks
2. **Details Tab** - View stock chart and trade
3. **Portfolio Tab** - Check your holdings and total value
4. **History Tab** - Review all past trades

### 💰 Trading

- Start with $50,000 in virtual cash
- Click any stock to view details
- Tap **Buy** to purchase shares
- Tap **Sell** to sell your holdings
- View your portfolio anytime

### 🔧 Technical Stack

- **Frontend**: React 18
- **Charts**: Chart.js
- **PWA**: Service Workers for offline support
- **Storage**: LocalStorage for data persistence
- **Styling**: Inline CSS (dark theme optimized)

### 📊 Stocks Included

- AAPL (Apple)
- GOOGL (Alphabet)
- MSFT (Microsoft)
- TSLA (Tesla)
- AMZN (Amazon)

### ⚙️ Configuration

Edit `app.jsx` to:
- Add more stocks
- Modify starting balance
- Change theme colors
- Integrate real APIs

### 🌐 Deployment

#### Deploy on GitHub Pages
```bash
# Push to your GitHub repository
git add .
git commit -m "Initial SWINGR release"
git push origin main
```

Then enable GitHub Pages in repository settings.

#### Deploy on Vercel
```bash
npm install -g vercel
vercel
```

#### Deploy on Netlify
1. Connect your GitHub repo
2. Set Build command: (leave empty for static)
3. Set Publish directory: `./` (or root)
4. Deploy!

### 🔐 Security Note

This is a demo/educational app using mock data. For real trading:
- Implement proper authentication
- Use real trading APIs (Alpha Vantage, IEX Cloud, etc.)
- Add SSL certificates
- Implement rate limiting
- Add proper error handling

### 📝 License

Free to use and modify for personal and commercial projects.

### 📧 Support

For issues or suggestions, create an issue in the repository.

---

**Happy Trading with SWINGR! 🚀📈**