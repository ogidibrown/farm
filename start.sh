#!/bin/bash

# FarmDirect Marketplace - Quick Start Script
echo "🌱 Setting up FarmDirect Marketplace..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm"
    exit 1
fi

echo "✅ npm $(npm --version) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Check for .env.local file
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local file not found!"
    echo "📋 Creating .env.local from template..."
    cp .env.local.example .env.local
    echo ""
    echo "⚠️  IMPORTANT: Please update .env.local with your Firebase credentials before running the app"
    echo "   1. Go to https://console.firebase.google.com"
    echo "   2. Create or select your project"
    echo "   3. Go to Project Settings > Your apps"
    echo "   4. Copy your Firebase config values to .env.local"
    echo ""
    echo "   Then run: npm run dev"
    exit 0
fi

echo "✅ Environment file found"
echo ""

# Start development server
echo "🚀 Starting development server..."
echo "   Your app will be available at http://localhost:3000"
echo ""
echo "   Press Ctrl+C to stop the server"
echo ""

npm run dev
