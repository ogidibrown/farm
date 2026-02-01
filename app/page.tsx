'use client';

import Link from 'next/link';
import { Sprout, Heart, DollarSign, ShoppingBag, ChevronRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-500 p-2 rounded-xl">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold cursor-pointer text-forest-800">DEKA</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#how-it-works" className="text-forest-600 cursor-pointer hover:text-forest-800 font-medium transition-colors">
                How It Works
              </Link>
              <Link href="#about" className="text-forest-600 cursor-pointer hover:text-forest-800 font-medium transition-colors">
                About
              </Link>
              <Link href="/farmers" className="text-forest-600 hover:text-forest-800 font-medium transition-colors">
                Farmers
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-forest-700 cursor-pointer hover:text-forest-900 font-medium transition-colors">
                Sign In
              </Link>
              <Link href="/signup" className="btn-primary cursor-pointer">
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-white to-earth-100 opacity-60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-6 animate-slide-down">
              <Sprout className="w-4 h-4 mr-2" />
              Freshly harvested today
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-black text-forest-900 mb-6 animate-fade-in leading-tight">
              Direct from the farm<br />
              <span className="text-primary-600">to your table.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-forest-600 mb-10 max-w-2xl mx-auto animate-slide-up">
              Support local growers and enjoy the freshest produce delivered to your neighborhood. No middlemen, just pure quality from earth to kitchen.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animate-delay-200">
              <Link href="/shop" className="btn-primary inline-flex items-center justify-center text-lg group">
                Shop Local Produce
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#how-it-works" className="btn-secondary inline-flex items-center cursor-pointer justify-center text-lg">
                Explore How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl hover:bg-primary-50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <Sprout className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">Always Fresh</h3>
              <p className="text-forest-600 text-lg">
                Harvested and delivered at peak ripeness. Tastes better, stays longer.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl hover:bg-primary-50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">Support Local</h3>
              <p className="text-forest-600 text-lg">
                Keep your community thriving by buying directly from the source.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl hover:bg-primary-50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">Fair Prices</h3>
              <p className="text-forest-600 text-lg">
                Better margins for farmers, better value and transparency for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Browse Market CTA */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-forest-900/90 to-forest-700/90"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
              
              <div className="relative p-12 h-80 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
                    <ShoppingBag className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-display text-4xl font-bold text-white mb-4">Browse the Market</h2>
                  <p className="text-white/90 text-lg mb-6">
                    Discover fresh fruits, vegetables, and dairy from local farms near you.
                  </p>
                </div>
                
                <Link href="/shop" className="inline-flex items-center text-white font-bold text-lg group-hover:translate-x-2 transition-transform">
                  Shop All Products
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>

            {/* Start Selling CTA */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-500"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQyIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gMTAgMCBMIDAgMCAwIDEwIiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utb3BhY2l0eT0iMC4xIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZDIpIi8+PC9zdmc+')] opacity-30"></div>
              
              <div className="relative p-12 h-80 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
                    <Sprout className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-display text-4xl font-bold text-white mb-4">Start Selling</h2>
                  <p className="text-white/90 text-lg mb-6">
                    Open your digital stall and reach thousands of local customers in minutes.
                  </p>
                </div>
                
                <Link href="/signup?role=farmer" className="inline-flex items-center text-white font-bold text-lg group-hover:translate-x-2 transition-transform">
                  Become a Seller 🌾
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-forest-600">The best of the season, sorted for you.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Vegetables', emoji: '🥬', color: 'from-green-400 to-green-500' },
              { name: 'Fruits', emoji: '🍎', color: 'from-red-400 to-orange-500' },
              { name: 'Dairy', emoji: '🧀', color: 'from-yellow-400 to-amber-500' },
              { name: 'Eggs', emoji: '🥚', color: 'from-orange-400 to-red-400' },
            ].map((category, index) => (
              <Link
                key={index}
                href={`/shop?category=${category.name.toLowerCase()}`}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-48"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative h-full flex flex-col items-center justify-center text-white p-6">
                  <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">{category.emoji}</div>
                  <h3 className="font-display text-2xl font-bold">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link href="/shop" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-bold text-lg group">
              View all categories
              <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-primary-500 p-2 rounded-xl">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <span className="font-display text-2xl font-bold">FarmDirect</span>
              </div>
              <p className="text-forest-300">
                Empowering local farmers and bringing the harvest closer to your home. Our mission is to build a sustainable food future for everyone.
              </p>
            </div>
            
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-forest-300">
                <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/start-selling" className="hover:text-white transition-colors">Start Selling</Link></li>
                <li><Link href="/safety" className="hover:text-white transition-colors">Safety & Trust</Link></li>
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-forest-300">
                <li><Link href="/farmers" className="hover:text-white transition-colors">Farmer Stories</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-forest-300">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-forest-700 pt-8 text-center text-forest-400">
            <p>© 2026 DEKA. All rights reserved. Keeping it local, keeping it fresh.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
