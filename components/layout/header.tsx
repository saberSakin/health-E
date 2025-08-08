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
  Settings, 
  User 
} from 'lucide-react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface HeaderProps {
  user?: {
    name: string;
    email: string;
  } | null;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: BarChart2 },
    { name: 'Tracker', path: '/tracker', icon: MessageSquare },
    { name: 'History', path: '/history', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  if (pathname === '/' && !user) {
    return null; // Don't show header on home page for non-logged in users
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
              <span className="text-lg font-bold text-white">H</span>
            </div>
            <span className="text-xl font-bold">health-E</span>
          </Link>
        </div>
        
        {user && (
          <>
            <nav className="hidden md:flex gap-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={cn(
                      "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors",
                      pathname === item.path && "text-foreground font-medium"
                    )}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
            
            <div className="flex items-center gap-4">
              <Link href="/settings">
                <Avatar className="h-9 w-9 bg-primary/20 hover:bg-primary/30 transition-colors cursor-pointer">
                  <AvatarFallback className="text-primary-foreground">
                    {user?.name ? getInitials(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;