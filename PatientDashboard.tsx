import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardHeader } from './DashboardHeader';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Video, Calendar as CalendarIcon, Pill, RefreshCw, Phone, MapPin, Clock, Edit } from 'lucide-react';
import { User, Appointment, Prescription } from '../App';
import { toast } from 'sonner@2.0.3';

interface PatientDashboardProps {
  user: User;
  appointments: Appointment[];
  prescriptions: Prescription[];
  onJoinCall: (appointment: Appointment) => void;
  onLogout: () => void;
  setPrescriptions: React.Dispatch<React.SetStateAction<Prescription[]>>;
  onBookAppointment: () => void;
  onEditAppointment: (appointment: Appointment) => void;
}

export function PatientDashboard({ 
  user, 
  appointments, 
  prescriptions,
  onJoinCall, 
  onLogout,
  setPrescriptions,
  onBookAppointment,
  onEditAppointment 
}: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedPharmacy, setSelectedPharmacy] = useState<Prescription | null>(null);

  const handleRefillRequest = (prescriptionId: string) => {
    setPrescriptions(prev => 
      prev.map(p => 
        p.id === prescriptionId 
          ? { ...p, status: 'refill-requested' as const }
          : p
      )
    );
    toast.success('Refill request sent to your physician');
  };

  const handleContactPharmacy = (prescription: Prescription) => {
    setSelectedPharmacy(prescription);
  };

  const renderDashboardContent = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="w-5 h-5" />
              <span>Upcoming Appointments</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {appointments.length === 0 ? (
              <p className="text-gray-500">No upcoming appointments</p>
            ) : (
              appointments.map((appointment) => (
                <div key={appointment.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{appointment.physicianName}</p>
                      <p className="text-sm text-gray-600">
                        {appointment.date} at {appointment.time}
                      </p>
                      <Badge variant="outline" className="mt-1">
                        {appointment.type}
                      </Badge>
                    </div>
                    <Badge 
                      variant={appointment.status === 'scheduled' ? 'default' : 'secondary'}
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    {appointment.status === 'scheduled' && (
                      <Button 
                        onClick={() => onJoinCall(appointment)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Join Video Call
                      </Button>
                    )}
                    <Button 
                      onClick={() => onEditAppointment(appointment)}
                      variant="outline"
                      className={appointment.status === 'scheduled' ? '' : 'flex-1'}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Book New Appointment */}
        <Card>
          <CardHeader>
            <CardTitle>Book New Appointment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-8">
              <CalendarIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="font-medium mb-2">Schedule Your Visit</h3>
              <p className="text-sm text-gray-600 mb-6">
                Book an appointment with one of our physicians
              </p>
              <Button 
                onClick={onBookAppointment}
                className="w-full"
              >
                <CalendarIcon className="w-4 h-4 mr-2" />
                Book New Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderPrescriptions = () => {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Pill className="w-5 h-5" />
              <span>My Prescriptions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {prescriptions.length === 0 ? (
              <p className="text-gray-500">No prescriptions found</p>
            ) : (
              prescriptions.map((prescription) => (
                <div key={prescription.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{prescription.medication}</h3>
                      <p className="text-sm text-gray-600">
                        {prescription.dosage} - {prescription.instructions}
                      </p>
                      <p className="text-sm text-gray-500">
                        Prescribed by {prescription.prescribedBy}
                      </p>
                      <p className="text-sm text-gray-500">
                        Pharmacy: {prescription.pharmacy}
                      </p>
                    </div>
                    <Badge 
                      variant={
                        prescription.status === 'filled' ? 'default' :
                        prescription.status === 'sent' ? 'secondary' :
                        prescription.status === 'refill-requested' ? 'outline' :
                        'destructive'
                      }
                    >
                      {prescription.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    {prescription.refillable && prescription.status !== 'refill-requested' && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleRefillRequest(prescription.id)}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Request Refill
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleContactPharmacy(prescription)}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Contact Pharmacy
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    );
  };



  const renderContent = () => {
    switch (activeTab) {
      case 'appointments':
        return renderDashboardContent();
      case 'prescriptions':
        return renderPrescriptions();
      case 'profile':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <p className="text-gray-600">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Role</label>
                  <p className="text-gray-600 capitalize">{user.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      default:
        return renderDashboardContent();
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
          title="Patient Dashboard"
          userName={user.name}
          notificationCount={2}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>

      {/* Pharmacy Contact Dialog */}
      <AlertDialog open={!!selectedPharmacy} onOpenChange={() => setSelectedPharmacy(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Pharmacy Contact Information</span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              Contact information for your pharmacy
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Pharmacy Name</span>
              </div>
              <p className="text-foreground ml-6">{selectedPharmacy?.pharmacy}</p>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Phone Number</span>
              </div>
              <p className="text-foreground ml-6">
                <a 
                  href={`tel:${selectedPharmacy?.pharmacyPhone}`}
                  className="text-primary hover:underline"
                >
                  {selectedPharmacy?.pharmacyPhone}
                </a>
              </p>
            </div>

            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Pill className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Prescription</span>
              </div>
              <p className="text-foreground ml-6">
                {selectedPharmacy?.medication} - {selectedPharmacy?.dosage}
              </p>
            </div>

            <div className="bg-muted p-3 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Typical Hours</span>
              </div>
              <p className="text-sm text-muted-foreground ml-6">
                Mon-Fri: 9:00 AM - 9:00 PM<br />
                Sat-Sun: 10:00 AM - 6:00 PM
              </p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSelectedPharmacy(null)}>
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
