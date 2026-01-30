# 🌱 FarmDirect Marketplace

A modern, full-stack farm-to-consumer marketplace built with Next.js 14, TypeScript, Tailwind CSS, and Firebase.

## ✨ Features

### For Buyers
- 🛒 Browse fresh produce from local farmers
- 🔍 Advanced search and filtering
- 🗺️ Distance-based farm discovery
- ⭐ Product ratings and reviews
- 🛍️ Shopping cart and checkout
- 📱 Fully responsive mobile experience

### For Farmers
- 📊 Comprehensive dashboard
- 📦 Inventory management
- 📈 Order tracking
- 💰 Wallet and payout system
- 📸 Product photo uploads
- 📝 Sales analytics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd farm-direct-marketplace
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Firebase**

Create a new Firebase project at [firebase.google.com](https://firebase.google.com)

Enable the following services:
- Authentication (Email/Password, Google, Apple)
- Firestore Database
- Storage

4. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

5. **Initialize Firestore Database**

Set up the following collections in Firestore:
- `users` - User profiles
- `products` - Product listings
- `orders` - Order history
- `reviews` - Product reviews
- `payouts` - Farmer payout records

6. **Set up Storage Rules**

In Firebase Storage, add these security rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{productId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

7. **Set up Firestore Rules**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.farmerId;
    }
    
    match /orders/{orderId} {
      allow read: if request.auth.uid == resource.data.customerId 
                  || request.auth.uid == resource.data.farmerId;
      allow create: if request.auth != null;
    }
  }
}
```

8. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
farm-direct-marketplace/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Landing page
│   ├── login/               # Authentication pages
│   ├── signup/
│   ├── shop/                # Marketplace
│   ├── product/[id]/        # Product details
│   ├── cart/                # Shopping cart
│   ├── checkout/            # Checkout flow
│   ├── farmer/              # Farmer dashboard
│   │   ├── dashboard/
│   │   ├── inventory/
│   │   ├── orders/
│   │   └── wallet/
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navigation.tsx
│   ├── ProductCard.tsx
│   └── ...
├── lib/                     # Utilities and configs
│   ├── firebase.ts         # Firebase configuration
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Helper functions
├── public/                  # Static assets
├── .env.local              # Environment variables (create this)
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Design System

### Colors
- **Primary (Green)**: `#22c55e` - Fresh, natural, growth
- **Forest**: Dark greens for text and accents
- **Earth**: Warm browns for secondary elements

### Typography
- **Display Font**: Cabinet Grotesk - Bold, modern headlines
- **Body Font**: Inter - Clean, readable text

### Components
All components follow a consistent design system with:
- Rounded corners (xl, 2xl, 3xl)
- Smooth transitions and hover states
- Accessible color contrasts
- Mobile-first responsive design

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase
  - Authentication
  - Firestore Database
  - Storage
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📱 Key Pages

### Public Pages
- `/` - Landing page
- `/shop` - Product marketplace
- `/product/[id]` - Product details
- `/login` - User login
- `/signup` - User registration

### Buyer Pages
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/orders` - Order history
- `/profile` - User profile

### Farmer Pages
- `/farmer/dashboard` - Overview and analytics
- `/farmer/inventory` - Product management
- `/farmer/orders` - Order management
- `/farmer/wallet` - Earnings and payouts

## 🔐 Authentication

The app supports multiple authentication methods:
- Email/Password
- Google Sign-In
- Apple Sign-In

Users can sign up as either:
- **Buyer**: Browse and purchase products
- **Farmer**: List and sell products

## 💾 Database Schema

### Users Collection
```typescript
{
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'farmer';
  photoURL?: string;
  location?: string;
  createdAt: Timestamp;
}
```

### Products Collection
```typescript
{
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: string;
  images: string[];
  farmerId: string;
  farmerName: string;
  farmName: string;
  stockQuantity: number;
  status: 'active' | 'out-of-stock' | 'inactive';
  organic: boolean;
  createdAt: Timestamp;
}
```

### Orders Collection
```typescript
{
  id: string;
  orderNumber: string;
  customerId: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Timestamp;
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Self-hosted with Docker

## 📈 Future Enhancements

- [ ] Real-time chat between buyers and farmers
- [ ] Subscription boxes
- [ ] Multi-vendor shopping cart
- [ ] Advanced analytics dashboard
- [ ] Mobile apps (React Native)
- [ ] AI-powered product recommendations
- [ ] Seasonal product alerts
- [ ] CSA (Community Supported Agriculture) memberships
- [ ] Recipe suggestions based on available produce
- [ ] Carbon footprint tracking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@farmdirect.com or join our Slack channel.

---

Built with ❤️ for local farmers and fresh food enthusiasts.
