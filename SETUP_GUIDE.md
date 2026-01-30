# 📋 Complete Setup Guide

This guide will walk you through setting up the FarmDirect Marketplace from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Firebase Setup](#firebase-setup)
3. [Local Development Setup](#local-development-setup)
4. [Database Configuration](#database-configuration)
5. [Testing](#testing)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- A **Firebase account** ([Sign up](https://firebase.google.com))
- **Git** for version control

## Firebase Setup

### Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "farm-direct-marketplace")
4. Disable Google Analytics (optional for development)
5. Click "Create project"

### Step 2: Enable Authentication

1. In your Firebase project, go to **Authentication** from the left sidebar
2. Click "Get started"
3. Enable the following sign-in methods:
   - **Email/Password**: Click on it and toggle "Enable"
   - **Google**: Click on it, toggle "Enable", and add your support email
   - **Apple** (optional): Follow Apple's configuration steps

### Step 3: Create Firestore Database

1. Go to **Firestore Database** from the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" for development (we'll add security rules later)
4. Select a Cloud Firestore location (choose the closest to your users)
5. Click "Enable"

### Step 4: Set Up Storage

1. Go to **Storage** from the left sidebar
2. Click "Get started"
3. Start in test mode
4. Choose the same location as your Firestore database
5. Click "Done"

### Step 5: Get Your Configuration

1. Go to **Project settings** (gear icon in the left sidebar)
2. Scroll down to "Your apps"
3. Click the web icon (`</>`)
4. Register your app with a nickname (e.g., "farm-direct-web")
5. Copy the `firebaseConfig` object

It should look like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Local Development Setup

### Step 1: Clone and Install

```bash
# Navigate to your projects directory
cd ~/projects

# Clone the repository (or your fork)
git clone <repository-url>
cd farm-direct-marketplace

# Install dependencies
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.local.example .env.local
```

2. Open `.env.local` in your text editor

3. Add your Firebase configuration values:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 3: Run Development Server

```bash
npm run dev
```

Your app should now be running at [http://localhost:3000](http://localhost:3000)

## Database Configuration

### Setting Up Security Rules

#### Firestore Rules

1. Go to Firestore Database in Firebase Console
2. Click on the "Rules" tab
3. Replace the content with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isSignedIn();
      allow create: if isSignedIn();
      allow update: if isOwner(userId);
      allow delete: if isOwner(userId);
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true; // Anyone can browse products
      allow create: if isSignedIn() && request.resource.data.farmerId == request.auth.uid;
      allow update, delete: if isSignedIn() && resource.data.farmerId == request.auth.uid;
    }
    
    // Orders collection
    match /orders/{orderId} {
      allow read: if isSignedIn() && (
        request.auth.uid == resource.data.customerId ||
        request.auth.uid == resource.data.farmerId
      );
      allow create: if isSignedIn() && request.resource.data.customerId == request.auth.uid;
      allow update: if isSignedIn() && (
        request.auth.uid == resource.data.customerId ||
        request.auth.uid == resource.data.farmerId
      );
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read: if true;
      allow create: if isSignedIn() && request.resource.data.customerId == request.auth.uid;
      allow update, delete: if isSignedIn() && resource.data.customerId == request.auth.uid;
    }
    
    // Payouts collection
    match /payouts/{payoutId} {
      allow read: if isSignedIn() && resource.data.farmerId == request.auth.uid;
      allow create: if isSignedIn() && request.resource.data.farmerId == request.auth.uid;
    }
  }
}
```

4. Click "Publish"

#### Storage Rules

1. Go to Storage in Firebase Console
2. Click on the "Rules" tab
3. Replace the content with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Product images
    match /products/{farmerId}/{productId}/{allPaths=**} {
      allow read: if true; // Anyone can view product images
      allow write: if request.auth != null && request.auth.uid == farmerId;
    }
    
    // User profile pictures
    match /users/{userId}/profile/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

4. Click "Publish"

### Initial Database Setup

You can manually create some test data or use the Firebase Console:

#### Create Test User (Farmer)
```json
Collection: users
Document ID: (auto-generate)
{
  "email": "farmer@example.com",
  "name": "Test Farmer",
  "role": "farmer",
  "farmName": "Green Valley Farm",
  "location": "Santa Rosa, CA",
  "createdAt": (Firebase Timestamp)
}
```

#### Create Test Product
```json
Collection: products
Document ID: (auto-generate)
{
  "name": "Organic Tomatoes",
  "description": "Fresh heirloom tomatoes",
  "price": 6.50,
  "unit": "lb",
  "category": "vegetables",
  "images": [],
  "farmerId": "YOUR_FARMER_USER_ID",
  "farmerName": "Test Farmer",
  "farmName": "Green Valley Farm",
  "farmLocation": "Santa Rosa, CA",
  "stockQuantity": 100,
  "status": "active",
  "organic": true,
  "tags": ["tomatoes", "organic", "heirloom"],
  "createdAt": (Firebase Timestamp),
  "updatedAt": (Firebase Timestamp)
}
```

## Testing

### Manual Testing Checklist

- [ ] User can sign up as a buyer
- [ ] User can sign up as a farmer
- [ ] User can log in
- [ ] Buyer can browse products
- [ ] Buyer can add items to cart
- [ ] Buyer can checkout
- [ ] Farmer can create products
- [ ] Farmer can view dashboard
- [ ] Farmer can manage inventory
- [ ] Farmer can view orders

### Test Accounts

Create these test accounts for development:

**Buyer Account:**
- Email: buyer@test.com
- Password: testpassword123

**Farmer Account:**
- Email: farmer@test.com
- Password: testpassword123

## Deployment

### Deploying to Vercel (Recommended)

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "Add New Project"

4. Import your GitHub repository

5. Configure your project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`

6. Add Environment Variables:
   - Click "Environment Variables"
   - Add all variables from your `.env.local` file
   - Make sure to add them for Production, Preview, and Development

7. Click "Deploy"

8. Your app will be live at `https://your-project.vercel.app`

### Custom Domain (Optional)

1. In your Vercel project, go to Settings > Domains
2. Add your custom domain
3. Follow the DNS configuration instructions
4. Wait for DNS propagation (usually 24-48 hours)

## Troubleshooting

### Common Issues

#### Firebase Connection Errors

**Problem:** "Firebase: Error (auth/invalid-api-key)"
**Solution:** Check that your API key in `.env.local` is correct and has no extra spaces

#### Build Errors

**Problem:** `Module not found: Can't resolve 'link'`
**Solution:** This is a typo in the code. Change `import Link from 'link'` to `import Link from 'next/link'`

#### Authentication Not Working

**Problem:** Users can't sign up
**Solution:** 
1. Check that Authentication is enabled in Firebase Console
2. Verify Email/Password provider is enabled
3. Check browser console for specific error messages

#### Firestore Permission Denied

**Problem:** "Missing or insufficient permissions"
**Solution:**
1. Verify Firestore rules are published
2. Check that the user is authenticated
3. Verify the user has the correct role

#### Image Upload Fails

**Problem:** Images won't upload to Storage
**Solution:**
1. Check Storage rules are published
2. Verify the file size is under 5MB
3. Check that the file type is allowed (jpg, png, webp)

### Getting Help

If you encounter issues not covered here:

1. Check the [GitHub Issues](https://github.com/your-repo/issues)
2. Join our [Discord community](https://discord.gg/your-invite)
3. Email support: support@farmdirect.com

## Next Steps

After setup, you might want to:

1. **Customize the design** - Edit colors in `tailwind.config.js`
2. **Add more features** - Check the "Future Enhancements" section in README
3. **Set up analytics** - Add Google Analytics or Vercel Analytics
4. **Configure email** - Set up email notifications with SendGrid or similar
5. **Add payment processing** - Integrate Stripe for real payments

---

🎉 Congratulations! Your FarmDirect Marketplace is now ready to use!
