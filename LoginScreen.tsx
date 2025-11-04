import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Stethoscope, Info } from 'lucide-react';
import { UserRole } from '../App';
import { toast } from 'sonner@2.0.3';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => boolean;
}

const demoCredentials = {
  patient: {
    email: 'john.patient@email.com',
    password: 'patient123',
    name: 'John Patient'
  },
  physician: {
    email: 'sarah.wilson@hospital.com',
    password: 'doctor123',
    name: 'Dr. Sarah Wilson'
  },
  admin: {
    email: 'admin@hospital.com',
    password: 'admin123',
    name: 'Admin User'
  }
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter both email and password.');
      return;
    }
    
    const success = onLogin(email, password);
    if (!success) {
      toast.error('Invalid email or password. Please use the demo credentials provided.');
    }
  };

  const handleQuickLogin = (role: UserRole) => {
    const credentials = demoCredentials[role];
    setEmail(credentials.email);
    setPassword(credentials.password);
    setSelectedRole(role);
    
    // Auto-login after setting credentials
    setTimeout(() => {
      const success = onLogin(credentials.email, credentials.password);
      if (success) {
        toast.success(`Welcome, ${credentials.name}!`);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-4xl flex gap-6">
        {/* Login Form */}
        <Card className="flex-1 max-w-md shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Stethoscope className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">HealthConnect</CardTitle>
            <div className="space-y-2">
              <p className="text-muted-foreground">Secure Healthcare Platform</p>
              <div className="flex items-center justify-center space-x-2 text-sm text-primary">
                <Info className="w-4 h-4" />
                <span>Demo Application</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-6 p-4 bg-muted rounded-lg border border-border">
              <h3 className="font-medium text-foreground mb-2">Welcome to HealthConnect!</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Experience our comprehensive telehealth platform with role-based access control. 
                Choose your role and explore the features designed for healthcare professionals and patients.
              </p>
              <p className="text-xs text-muted-foreground">
                Use the demo credentials provided below or click "Quick Login" buttons.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Login As</Label>
                <Select value={selectedRole} onValueChange={(value: UserRole) => setSelectedRole(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="physician">Physician</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full">
                Log In
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                Access customized based on assigned role
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Demo Credentials Panel */}
        <Card className="flex-1 max-w-lg shadow-xl">
          <CardHeader className="bg-[rgba(55,65,81,0)]">
            <CardTitle className="text-lg flex items-center space-x-2">
              <Info className="w-5 h-5 text-primary" />
              <span>Demo Credentials</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Click any role below to auto-fill login credentials
            </p>
          </CardHeader>
          <CardContent className="space-y-4 bg-[rgba(0,0,0,0)]">
            {/* Patient Credentials */}
            <div className="border rounded-lg p-4 hover:bg-muted transition-colors">
              <div className="flex justify-between items-start mb-2 bg-[rgba(0,0,0,0)]">
                <div>
                  <Badge variant="outline" className="mb-2">Patient</Badge>
                  <p className="font-medium">{demoCredentials.patient.name}</p>
                  <p className="text-sm text-muted-foreground">{demoCredentials.patient.email}</p>
                  <p className="text-sm text-muted-foreground">Password: {demoCredentials.patient.password}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleQuickLogin('patient')}
                >
                  Quick Login
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Access: Appointments, Prescriptions, Lab Results, Video Calls
              </p>
            </div>

            {/* Physician Credentials */}
            <div className="border rounded-lg p-4 hover:bg-muted transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <Badge variant="outline" className="mb-2">Physician</Badge>
                  <p className="font-medium">{demoCredentials.physician.name}</p>
                  <p className="text-sm text-muted-foreground">{demoCredentials.physician.email}</p>
                  <p className="text-sm text-muted-foreground">Password: {demoCredentials.physician.password}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleQuickLogin('physician')}
                >
                  Quick Login
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Access: Patient Records, Prescriptions, Lab Orders, Video Consultations
              </p>
            </div>

            {/* Admin Credentials */}
            <div className="border rounded-lg p-4 hover:bg-muted transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <Badge variant="outline" className="mb-2">Admin</Badge>
                  <p className="font-medium">{demoCredentials.admin.name}</p>
                  <p className="text-sm text-muted-foreground">{demoCredentials.admin.email}</p>
                  <p className="text-sm text-muted-foreground">Password: {demoCredentials.admin.password}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleQuickLogin('admin')}
                >
                  Quick Login
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Access: User Management, Reports, System Analytics
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}