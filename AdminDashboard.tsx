import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Calendar } from "./ui/calendar";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";
import {
  Users,
  Calendar as CalendarIcon,
  BarChart3,
  Plus,
  Edit,
  UserCheck,
} from "lucide-react";
import { User, Appointment } from "../App";

interface AdminDashboardProps {
  user: User;
  users: User[];
  appointments: Appointment[];
  onLogout: () => void;
  onAddUser: () => void;
  onViewAppointment: (appointment: Appointment) => void;
  onViewChart: () => void;
  onEditUser: (user: User) => void;
}

export function AdminDashboard({
  user,
  users,
  appointments,
  onLogout,
  onAddUser,
  onViewAppointment,
  onViewChart,
  onEditUser,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedDate, setSelectedDate] = useState<
    Date | undefined
  >(new Date());

  // Helper function to format date to YYYY-MM-DD
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Get appointments for a specific date
  const getAppointmentsForDate = (date: Date | undefined): Appointment[] => {
    if (!date) return [];
    const dateStr = formatDate(date);
    return appointments.filter(apt => apt.date === dateStr);
  };

  // Get all dates that have appointments
  const getDatesWithAppointments = (): Date[] => {
    const dates = appointments.map(apt => {
      const [year, month, day] = apt.date.split('-').map(Number);
      return new Date(year, month - 1, day);
    });
    return dates;
  };

  const selectedDateAppointments = getAppointmentsForDate(selectedDate);
  const datesWithAppointments = getDatesWithAppointments();

  const kpiData = {
    totalPatients: users.filter((u) => u.role === "patient")
      .length,
    totalPhysicians: users.filter((u) => u.role === "physician")
      .length,
    totalAppointments: appointments.length,
    todayAppointments: appointments.filter(
      (a) => a.date === "2025-09-02",
    ).length,
  };

  const renderDashboard = () => {
    return (
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Patients
                  </p>
                  <p className="text-3xl font-bold">
                    {kpiData.totalPatients}
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Active Physicians
                  </p>
                  <p className="text-3xl font-bold">
                    {kpiData.totalPhysicians}
                  </p>
                </div>
                <UserCheck className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Consultations
                  </p>
                  <p className="text-3xl font-bold">
                    {kpiData.totalAppointments}
                  </p>
                </div>
                <CalendarIcon className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Today's Appointments
                  </p>
                  <p className="text-3xl font-bold">
                    {kpiData.todayAppointments}
                  </p>
                </div>
                <BarChart3 className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.slice(0, 5).map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">
                        {user.email}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="capitalize"
                    >
                      {user.role}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Appointments Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Appointment Calendar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
                modifiers={{
                  hasAppointment: datesWithAppointments
                }}
                modifiersStyles={{
                  hasAppointment: {
                    fontWeight: 'bold',
                    textDecoration: 'underline',
                    color: '#2563eb'
                  }
                }}
              />
              
              {/* Selected Date Appointments */}
              {selectedDate && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">
                      {selectedDate.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <Badge variant="secondary">
                      {selectedDateAppointments.length} {selectedDateAppointments.length === 1 ? 'appointment' : 'appointments'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    {selectedDateAppointments.length > 0 ? (
                      selectedDateAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => onViewAppointment(appointment)}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-sm">
                                {appointment.time}
                              </p>
                              <p className="text-xs text-gray-600">
                                {appointment.patientName}
                              </p>
                              <p className="text-xs text-gray-500">
                                with {appointment.physicianName}
                              </p>
                            </div>
                            <Badge variant="outline" className="capitalize text-xs">
                              {appointment.type}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No appointments scheduled
                      </p>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderUsers = () => {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">
            User Management
          </h2>
          <Button onClick={onAddUser}>
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.name}
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="capitalize"
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onEditUser(user)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderAppointments = () => {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">
          Appointment Management
        </h2>

        <Card>
          <CardHeader>
            <CardTitle>All Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => onViewAppointment(appointment)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">
                        {appointment.patientName}
                      </p>
                      <p className="text-sm text-gray-600">
                        with {appointment.physicianName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {appointment.date} at {appointment.time}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Badge
                        variant="outline"
                        className="capitalize"
                      >
                        {appointment.type}
                      </Badge>
                      <Badge
                        variant={
                          appointment.status === "scheduled"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {appointment.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderReports = () => {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">
          Reports & Analytics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardHeader>
              <CardTitle className="text-lg">
                Patient Demographics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                <BarChart3 className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Age and gender distribution
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardHeader>
              <CardTitle className="text-lg">
                Appointment Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                <BarChart3 className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Monthly appointment volume
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={onViewChart}
          >
            <CardHeader>
              <CardTitle className="text-lg">
                Provider Utilization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                <BarChart3 className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Physician workload analysis
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sample table for demonstration */}
        <Card>
          <CardHeader>
            <CardTitle>System Usage Report</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Metric</TableHead>
                  <TableHead>This Month</TableHead>
                  <TableHead>Last Month</TableHead>
                  <TableHead>Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Total Logins</TableCell>
                  <TableCell>1,234</TableCell>
                  <TableCell>1,087</TableCell>
                  <TableCell className="text-green-600">
                    +13.5%
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Video Calls</TableCell>
                  <TableCell>456</TableCell>
                  <TableCell>398</TableCell>
                  <TableCell className="text-green-600">
                    +14.6%
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Prescriptions</TableCell>
                  <TableCell>789</TableCell>
                  <TableCell>723</TableCell>
                  <TableCell className="text-green-600">
                    +9.1%
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "users":
        return renderUsers();
      case "appointments":
        return renderAppointments();
      case "reports":
        return renderReports();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar
        userRole={user.role}
        userName={user.name}
        activeItem={activeTab}
        onItemClick={setActiveTab}
        onLogout={onLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="Admin Dashboard"
          userName={user.name}
          showSearch={true}
          notificationCount={0}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}