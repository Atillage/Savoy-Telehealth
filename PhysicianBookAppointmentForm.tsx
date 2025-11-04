import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, Plus, Search, UserPlus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Patient {
  id: string;
  name: string;
  email: string;
}

interface PhysicianBookAppointmentFormProps {
  onBookAppointment: (appointmentData: {
    patientName: string;
    date: string;
    time: string;
    type: 'consultation' | 'follow-up' | 'emergency';
  }) => void;
}

export function PhysicianBookAppointmentForm({ onBookAppointment }: PhysicianBookAppointmentFormProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  
  // New patient form state
  const [newPatient, setNewPatient] = useState({
    name: '',
    email: ''
  });

  // Appointment form state
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    type: 'consultation' as 'consultation' | 'follow-up' | 'emergency'
  });

  // Mock patient data - in a real app, this would come from props or API
  const [patients, setPatients] = useState<Patient[]>([
    { id: '1', name: 'John Patient', email: 'john.patient@email.com' },
    { id: '2', name: 'Jane Smith', email: 'jane.smith@email.com' },
    { id: '3', name: 'Bob Johnson', email: 'bob.johnson@email.com' },
  ]);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPatient = () => {
    if (!newPatient.name || !newPatient.email) {
      toast.error('Please fill in all patient fields');
      return;
    }

    const patient: Patient = {
      id: (patients.length + 1).toString(),
      name: newPatient.name,
      email: newPatient.email
    };

    setPatients([...patients, patient]);
    setSelectedPatient(patient.name);
    setNewPatient({ name: '', email: '' });
    setShowAddPatient(false);
    toast.success('Patient added successfully');
  };

  const handleBookAppointment = () => {
    if (!selectedPatient) {
      toast.error('Please select a patient');
      return;
    }

    if (!appointmentData.date || !appointmentData.time) {
      toast.error('Please fill in all appointment fields');
      return;
    }

    onBookAppointment({
      patientName: selectedPatient,
      date: appointmentData.date,
      time: appointmentData.time,
      type: appointmentData.type
    });

    // Reset form
    setSelectedPatient('');
    setAppointmentData({
      date: '',
      time: '',
      type: 'consultation'
    });
    setSearchQuery('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Book New Appointment</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 bg-[rgba(0,0,0,0.11)]">
        {/* Patient Selection Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Select Patient</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddPatient(!showAddPatient)} className="bg-[rgba(12,67,122,1)] text-[rgba(255,255,255,0.99)]"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add New Patient
            </Button>
          </div>

          {/* Search for existing patient */}
          {!showAddPatient && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 placeholder:font-semibold"
                />
              </div>

              {searchQuery && (
                <div className="border rounded-lg max-h-48 overflow-y-auto">
                  {filteredPatients.length > 0 ? (
                    filteredPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className={`p-3 cursor-pointer hover:bg-gray-50 border-b last:border-b-0 ${
                          selectedPatient === patient.name ? 'bg-primary/10' : ''
                        }`}
                        onClick={() => {
                          setSelectedPatient(patient.name);
                          setSearchQuery('');
                        }}
                      >
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm text-gray-600">{patient.email}</p>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-sm text-gray-500">No patients found</div>
                  )}
                </div>
              )}

              {selectedPatient && (
                <div className="p-3 bg-primary/10 border border-primary rounded-lg">
                  <p className="font-medium text-primary">Selected: {selectedPatient}</p>
                </div>
              )}
            </div>
          )}

          {/* Add new patient form */}
          {showAddPatient && (
            <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
              <div>
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  placeholder="Enter patient name"
                  value={newPatient.name}
                  onChange={(e) => setNewPatient(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="patientEmail">Patient Email</Label>
                <Input
                  id="patientEmail"
                  type="email"
                  placeholder="Enter patient email"
                  value={newPatient.email}
                  onChange={(e) => setNewPatient(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleAddPatient} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Patient
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddPatient(false);
                    setNewPatient({ name: '', email: '' });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Appointment Details Section */}
        <div className="space-y-4 pt-4 border-t">
          <Label>Appointment Details</Label>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={appointmentData.date}
                onChange={(e) => setAppointmentData(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={appointmentData.time}
                onChange={(e) => setAppointmentData(prev => ({ ...prev, time: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="type">Appointment Type</Label>
            <Select
              value={appointmentData.type}
              onValueChange={(value) => setAppointmentData(prev => ({ 
                ...prev, 
                type: value as 'consultation' | 'follow-up' | 'emergency' 
              }))}
            >
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Book Appointment Button */}
        <Button onClick={handleBookAppointment} className="w-full">
          <Calendar className="w-4 h-4 mr-2" />
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  );
}
