"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  Home, 
  BarChart2, 
  MessageSquare, 
  History, 
  Settings
} from 'lucide-react';

const MobileNav: React.FC = () => {
  const pathname = usePathname();
  
  // Don't show navigation on landing page
  if (pathname === '/') {
    return null;
  }

  const navItems = [
    { name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Tracker', path: '/tracker', icon: MessageSquare },
    { name: 'History', path: '/history', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden h-16 bg-background border-t border-border/40 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex w-full items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          
          return (
            <Link
              key={item.path}
              href={item.path}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <div 
                className={cn(
                  "flex flex-col items-center justify-center rounded-md p-2 transition-colors",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon size={22} />
                <span className="text-xs mt-1">{item.name}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;