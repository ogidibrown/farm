'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sprout, 
  TrendingUp, 
  ShoppingBag, 
  Star, 
  Users, 
  Package, 
  Truck, 
  MessageSquare,
  DollarSign,
  AlertCircle 
} from 'lucide-react';

export default function FarmerDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/50 via-white to-earth-50/50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-500 p-2 rounded-xl">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-forest-800">HarvestDirect</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link href="/farmer/dashboard" className="text-primary-600 font-semibold">Dashboard</Link>
              <Link href="/farmer/inventory" className="text-forest-600 hover:text-forest-800 font-medium">Inventory</Link>
              <Link href="/farmer/orders" className="text-forest-600 hover:text-forest-800 font-medium">Orders</Link>
              <Link href="/farmer/wallet" className="text-forest-600 hover:text-forest-800 font-medium">Earnings</Link>
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-bold">JD</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-forest-900 mb-2">Dashboard Overview</h1>
          <p className="text-forest-600 text-lg">Welcome back, Farmer Joe! Here's your harvest summary for today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Earnings */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary-600" />
              </div>
              <div className="flex items-center text-sm font-semibold text-primary-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12.5%
              </div>
            </div>
            <div className="text-sm text-forest-600 mb-1">Total Earnings</div>
            <div className="font-display text-3xl font-bold text-forest-900">$12,450.00</div>
          </div>

          {/* Active Orders */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex items-center text-sm font-semibold text-blue-600">
                +3 today
              </div>
            </div>
            <div className="text-sm text-forest-600 mb-1">Active Orders</div>
            <div className="font-display text-3xl font-bold text-forest-900">18</div>
          </div>

          {/* Store Rating */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                <Star className="w-6 h-6 text-amber-600" />
              </div>
              <div className="flex items-center text-sm font-semibold text-amber-600">
                4.9/5
              </div>
            </div>
            <div className="text-sm text-forest-600 mb-1">Store Rating</div>
            <div className="font-display text-3xl font-bold text-forest-900">128 Reviews</div>
          </div>

          {/* Repeat Customers */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex items-center text-sm font-semibold text-purple-600">
                +8%
              </div>
            </div>
            <div className="text-sm text-forest-600 mb-1">Repeat Customers</div>
            <div className="font-display text-3xl font-bold text-forest-900">64%</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-forest-900">Recent Activity</h2>
              <Link href="/farmer/orders" className="text-primary-600 hover:text-primary-700 font-semibold">
                View All
              </Link>
            </div>

            <div className="card divide-y divide-gray-100">
              {[
                {
                  icon: ShoppingBag,
                  iconBg: 'bg-primary-100',
                  iconColor: 'text-primary-600',
                  title: 'New Order Received (#ORD-8821)',
                  description: '2x Heirloom Tomatoes, 1x Organic Kale',
                  amount: '+$42.50',
                  time: '5 mins ago',
                },
                {
                  icon: Truck,
                  iconBg: 'bg-blue-100',
                  iconColor: 'text-blue-600',
                  title: 'Order Shipped (#ORD-8790)',
                  description: 'Out for delivery to Sarah Jenkins',
                  status: 'In Transit',
                  time: '2 hours ago',
                },
                {
                  icon: MessageSquare,
                  iconBg: 'bg-amber-100',
                  iconColor: 'text-amber-600',
                  title: 'New Message from Michael R.',
                  description: 'Are the strawberries still in season?',
                  time: '4 hours ago',
                },
                {
                  icon: DollarSign,
                  iconBg: 'bg-primary-100',
                  iconColor: 'text-primary-600',
                  title: 'Payout Processed',
                  description: 'Funds transferred to ending in ...9012',
                  amount: '$1,200.00',
                  time: 'Yesterday',
                },
              ].map((activity, index) => (
                <div key={index} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl ${activity.iconBg} flex items-center justify-center flex-shrink-0`}>
                      <activity.icon className={`w-6 h-6 ${activity.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-forest-900 mb-1">{activity.title}</h3>
                          <p className="text-forest-600 text-sm">{activity.description}</p>
                        </div>
                        {activity.amount && (
                          <div className="text-primary-600 font-bold ml-4">{activity.amount}</div>
                        )}
                        {activity.status && (
                          <div className="badge badge-info ml-4">{activity.status}</div>
                        )}
                      </div>
                      <div className="text-forest-500 text-sm mt-2">{activity.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Inventory Alerts */}
            <div>
              <h2 className="font-display text-2xl font-bold text-forest-900 mb-4">Inventory Alerts</h2>
              <div className="card p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-forest-900 mb-1">Strawberries</h3>
                    <p className="text-sm text-forest-600">Only 2kg left</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-forest-900 mb-1">Organic Kale</h3>
                    <p className="text-sm text-forest-600">5 bunches left</p>
                  </div>
                </div>
                <button className="w-full btn-primary text-sm">
                  Restock Inventory
                </button>
              </div>
            </div>

            {/* Weekly Goal */}
            <div>
              <h2 className="font-display text-2xl font-bold text-forest-900 mb-4">Weekly Goal</h2>
              <div className="card p-6 bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                <div className="mb-4">
                  <div className="text-sm opacity-90 mb-2">Weekly Goal</div>
                  <div className="font-display text-3xl font-bold">82% Complete</div>
                </div>
                
                <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-white rounded-full" style={{ width: '82%' }}></div>
                </div>
                
                <p className="text-sm opacity-90">
                  You need <strong>$450</strong> more in sales to reach your weekly target of <strong>$2,000</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
