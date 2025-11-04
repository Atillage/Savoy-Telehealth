import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Calendar, 
  FileText, 
  User, 
  Users, 
  Stethoscope, 
  Pill,
  BarChart3,
  Settings,
  LogOut,
  Activity,
  ClipboardList
} from 'lucide-react';
import { UserRole } from '../App';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  key: string;
  active?: boolean;
}

interface DashboardSidebarProps {
  userRole: UserRole;
  userName: string;
  activeItem: string;
  onItemClick: (key: string) => void;
  onLogout: () => void;
}

export function DashboardSidebar({ userRole, userName, activeItem, onItemClick, onLogout }: DashboardSidebarProps) {
  const getMenuItems = (): SidebarItem[] => {
    switch (userRole) {
      case 'patient':
        return [
          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', key: 'dashboard' },
          { icon: <Pill className="w-4 h-4" />, label: 'My Prescriptions', key: 'prescriptions' },
          { icon: <User className="w-4 h-4" />, label: 'Profile', key: 'profile' },
        ];
      case 'physician':
        return [
          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', key: 'dashboard' },
          { icon: <Users className="w-4 h-4" />, label: 'Book Appointment', key: 'patients' },
          { icon: <FileText className="w-4 h-4" />, label: 'Records', key: 'records' },
          { icon: <Pill className="w-4 h-4" />, label: 'Prescriptions', key: 'prescriptions' },
        ];
      case 'nurse':
        return [
          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', key: 'dashboard' },
          { icon: <ClipboardList className="w-4 h-4" />, label: 'Tasks', key: 'tasks' },
          { icon: <Activity className="w-4 h-4" />, label: 'Vitals', key: 'vitals' },
          { icon: <Calendar className="w-4 h-4" />, label: 'Appointments', key: 'appointments' },
        ];
      case 'admin':
        return [
          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', key: 'dashboard' },
          { icon: <Users className="w-4 h-4" />, label: 'Users', key: 'users' },
          { icon: <Calendar className="w-4 h-4" />, label: 'Appointments', key: 'appointments' },
          { icon: <FileText className="w-4 h-4" />, label: 'Reports', key: 'reports' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-[14px] py-[21px] w-3/4 mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">HealthConnect</h2>
            <p className="text-sm text-muted-foreground capitalize">{userRole} Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.key}
            variant={activeItem === item.key ? "default" : "ghost"}
            className={`w-full justify-start space-x-3 ${
              activeItem === item.key 
                ? 'bg-primary text-primary-foreground' 
                : 'text-foreground hover:bg-muted'
            }`}
            onClick={() => onItemClick(item.key)}
          >
            {item.icon}
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-border space-y-2">
        <div className="flex items-center space-x-3 p-2">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{userName}</p>
            <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start space-x-3 text-foreground hover:bg-muted"
          onClick={onLogout}
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );
}