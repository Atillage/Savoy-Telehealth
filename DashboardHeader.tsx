import React from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Bell, Search, User } from 'lucide-react';
import { Badge } from './ui/badge';

interface DashboardHeaderProps {
  title: string;
  userName: string;
  showSearch?: boolean;
  notificationCount?: number;
}

export function DashboardHeader({ title, userName, showSearch = false, notificationCount = 0 }: DashboardHeaderProps) {
  return (
    <header className="bg-[#374151] text-white border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[rgba(255,255,255,1)]">{title}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {showSearch && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />

            </div>
          )}
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
              >
                {notificationCount}
              </Badge>
            )}
          </Button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
            <span className="text-sm font-medium text-[rgba(255,255,255,1)]">{userName}</span>
          </div>
        </div>
      </div>
    </header>
  );
}