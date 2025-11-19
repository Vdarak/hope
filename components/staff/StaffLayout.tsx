'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  FileText, 
  Settings,
  Menu,
  X
} from 'lucide-react';

interface StaffLayoutProps {
  children: React.ReactNode;
}

export default function StaffLayout({ children }: StaffLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigation = [
    { name: 'Dashboard', href: '/staff/dashboard', icon: LayoutDashboard },
    { name: 'Residents', href: '/staff/residents', icon: Users },
    { name: 'Activities', href: '/staff/activities', icon: Activity },
    { name: 'Reports', href: '/staff/reports', icon: FileText },
    { name: 'Settings', href: '/staff/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-[#1F2121]">
      {/* Sidebar */}
      <aside
        className={`
          ${sidebarOpen ? 'w-64' : 'w-20'}
          bg-[#133C3B] text-white transition-all duration-300 flex flex-col
        `}
      >
        <div className="p-6 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && (
            <h1 className="text-2xl font-bold">Hope Staff</h1>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white hover:bg-gray-700 p-2 rounded-lg"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Icon className="w-6 h-6 flex-shrink-0" />
                {sidebarOpen && <span className="text-lg">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            {sidebarOpen ? 'Back to Home' : '←'}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
