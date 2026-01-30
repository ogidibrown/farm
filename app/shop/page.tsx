'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Sprout, Filter, MapPin, Star } from 'lucide-react';

// Mock data
const products = [
  {
    id: '1',
    name: 'Organic Heirloom Tomatoes',
    price: 6.50,
    unit: 'lb',
    image: '🍅',
    farmer: 'Green Valley Farm',
    location: '2 MILES',
    rating: 4.9,
    reviews: 128,
    organic: true,
    inStock: true,
  },
  {
    id: '2',
    name: 'Fresh Sourdough Bread',
    price: 8.00,
    unit: 'each',
    image: '🍞',
    farmer: 'Wild Yeast Bakery',
    location: '5 MILES',
    rating: 4.8,
    reviews: 95,
    organic: false,
    inStock: true,
  },
  {
    id: '3',
    name: 'Grade A Farm Eggs',
    price: 5.00,
    unit: 'doz',
    image: '🥚',
    farmer: 'Sunny Side Acres',
    location: '3 MILES',
    rating: 4.9,
    reviews: 203,
    organic: false,
    inStock: true,
  },
  {
    id: '4',
    name: 'Honeycrisp Apples',
    price: 4.00,
    unit: 'lb',
    image: '🍎',
    farmer: 'Orchard Hill',
    location: '7 MILES',
    rating: 4.7,
    reviews: 156,
    organic: false,
    inStock: true,
  },
  {
    id: '5',
    name: 'Wildflower Honey',
    price: 12.00,
    unit: 'each',
    image: '🍯',
    farmer: "The Beekeeper's Hub",
    location: '10 MILES',
    rating: 5.0,
    reviews: 89,
    organic: true,
    inStock: true,
  },
  {
    id: '6',
    name: 'Baby Spinach',
    price: 3.50,
    unit: 'bag',
    image: '🥬',
    farmer: 'Leafy Greens Co.',
    location: '4 MILES',
    rating: 4.6,
    reviews: 74,
    organic: true,
    inStock: true,
  },
  {
    id: '7',
    name: 'Grass-fed Butter',
    price: 7.00,
    unit: 'each',
    image: '🧈',
    farmer: 'Meadow Dairy',
    location: '6 MILES',
    rating: 4.8,
    reviews: 112,
    organic: false,
    inStock: true,
  },
  {
    id: '8',
    name: 'Summer Squash',
    price: 2.50,
    unit: 'lb',
    image: '🥒',
    farmer: 'Sunnyside Farm',
    location: '2 MILES',
    rating: 4.5,
    reviews: 67,
    organic: false,
    inStock: true,
  },
];

export default function ShopPage() {
  const [cartCount, setCartCount] = useState(3);
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/50 via-white to-earth-50/50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary-500 p-2 rounded-xl">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-forest-800">FarmDirect</span>
            </Link>
            
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search fresh produce, farmers, or markets..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <ShoppingCart className="w-6 h-6 text-forest-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <User className="w-6 h-6 text-forest-700" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-forest-900 mb-4 flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter By
                </h3>
              </div>

              <div className="card p-6 space-y-4">
                <h4 className="font-semibold text-forest-800">Categories</h4>
                <div className="space-y-2">
                  {['All Produce', 'Vegetables', 'Fruits', 'Dairy & Eggs', 'Bakery', 'Pantry'].map((category) => (
                    <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        className="w-4 h-4 text-primary-600"
                        defaultChecked={category === 'All Produce'}
                      />
                      <span className="text-forest-600 group-hover:text-forest-800 transition-colors">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <h4 className="font-semibold text-forest-800">Filters</h4>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-forest-600">Organic Only</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-forest-600">On Sale</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-forest-600">Free Pickup</span>
                  </label>
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <h4 className="font-semibold text-forest-800">Distance</h4>
                <input
                  type="range"
                  min="1"
                  max="50"
                  defaultValue="25"
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-forest-600">
                  <span>1 mi</span>
                  <span>25 mi</span>
                  <span>50 mi</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-8">
              <h1 className="font-display text-4xl font-bold text-forest-900 mb-2">Fresh Produce</h1>
              <p className="text-forest-600 text-lg">Showing 124 items from local farmers in your area</p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              <button className="px-4 py-2 bg-primary-500 text-white rounded-full font-medium hover:bg-primary-600 transition-colors">
                All Items
              </button>
              <button className="px-4 py-2 bg-white text-forest-700 rounded-full font-medium border-2 border-gray-200 hover:border-primary-300 transition-colors">
                In Season
              </button>
              <button className="px-4 py-2 bg-white text-forest-700 rounded-full font-medium border-2 border-gray-200 hover:border-primary-300 transition-colors">
                New Harvest
              </button>
              <button className="px-4 py-2 bg-white text-forest-700 rounded-full font-medium border-2 border-gray-200 hover:border-primary-300 transition-colors">
                Under $10
              </button>
              <button className="px-4 py-2 bg-white text-forest-700 rounded-full font-medium border-2 border-gray-200 hover:border-primary-300 transition-colors">
                Bulk Orders
              </button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="card overflow-hidden hover:scale-105 transition-transform group"
                >
                  <div className="aspect-square bg-gradient-to-br from-primary-100 to-earth-100 flex items-center justify-center text-8xl">
                    {product.image}
                  </div>
                  
                  <div className="p-4">
                    {product.organic && (
                      <div className="badge badge-success text-xs mb-2">
                        🌿 ORGANIC CERTIFIED
                      </div>
                    )}
                    
                    <h3 className="font-display text-lg font-bold text-forest-900 mb-1 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center text-sm text-forest-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="font-medium">{product.farmer}</span>
                      <span className="mx-2">•</span>
                      <span>{product.location}</span>
                    </div>
                    
                    <div className="flex items-center mb-3">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                      <span className="font-semibold text-forest-800">{product.rating}</span>
                      <span className="text-forest-500 text-sm ml-1">({product.reviews} reviews)</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-2xl font-bold text-primary-600">${product.price}</span>
                        <span className="text-forest-600 text-sm ml-1">/ {product.unit}</span>
                      </div>
                      
                      <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold transition-colors">
                        Add
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center items-center space-x-2">
              <button className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg font-semibold">1</button>
              <button className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">2</button>
              <button className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">3</button>
              <span className="px-2">...</span>
              <button className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">12</button>
              <button className="px-4 py-2 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">
                Next
              </button>
            </div>
          </main>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-forest-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary-400" />
            <span className="font-medium">Meet the makers</span>
          </div>
          <button className="px-5 py-2 bg-primary-500 hover:bg-primary-600 rounded-full font-semibold transition-colors">
            View Map
          </button>
        </div>
      </div>
    </div>
  );
}
