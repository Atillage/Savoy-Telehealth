import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardHeader } from './DashboardHeader';
import { PhysicianBookAppointmentForm } from './PhysicianBookAppointmentForm';
import { AllergyModal, Allergy } from './AllergyModal';
import { Calendar, User, FileText, Plus, Save, Send, Video, Edit, X, Check, Search, AlertTriangle } from 'lucide-react';
import { User as UserType, Appointment, Prescription, PatientRecord } from '../App';
import { toast } from 'sonner@2.0.3';

interface PhysicianDashboardProps {
  user: UserType;
  appointments: Appointment[];
  prescriptions: Prescription[];
  patientRecords: PatientRecord[];
  onLogout: () => void;
  onJoinCall?: (appointment: Appointment) => void;
  setPrescriptions: React.Dispatch<React.SetStateAction<Prescription[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  setPatientRecords: React.Dispatch<React.SetStateAction<PatientRecord[]>>;
}

export function PhysicianDashboard({ 
  user, 
  appointments, 
  prescriptions,
  patientRecords,
  onLogout,
  onJoinCall,
  setPrescriptions,
  setAppointments,
  setPatientRecords
}: PhysicianDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPatient, setSelectedPatient] = useState<Appointment | null>(null);
  const [notes, setNotes] = useState('');
  const [showNewPrescription, setShowNewPrescription] = useState(false);
  const [isEditingRecord, setIsEditingRecord] = useState(false);
  const [editedRecord, setEditedRecord] = useState<PatientRecord | null>(null);
  const [patientSearchQuery, setPatientSearchQuery] = useState('');
  const [showAllergyModal, setShowAllergyModal] = useState(false);
  
  // New prescription form state
  const [newPrescription, setNewPrescription] = useState({
    patientName: '',
    medication: '',
    dosage: '',
    instructions: '',
    pharmacy: ''
  });

  const todaysAppointments = appointments.filter(apt => apt.date === '2025-09-02');

  // Get all unique patients from appointments and records
  const getAllPatients = () => {
    const patientsMap = new Map<string, { name: string; lastVisit?: string; hasRecord: boolean }>();
    
    // Add patients from appointments
    appointments.forEach(apt => {
      if (!patientsMap.has(apt.patientName)) {
        patientsMap.set(apt.patientName, {
          name: apt.patientName,
          lastVisit: apt.date,
          hasRecord: patientRecords.some(r => r.patientName === apt.patientName)
        });
      }
    });
    
    // Add patients from records who might not have appointments
    patientRecords.forEach(record => {
      if (!patientsMap.has(record.patientName)) {
        patientsMap.set(record.patientName, {
          name: record.patientName,
          hasRecord: true
        });
      }
    });
    
    return Array.from(patientsMap.values());
  };

  const filteredPatients = getAllPatients().filter(patient =>
    patient.name.toLowerCase().includes(patientSearchQuery.toLowerCase())
  );

  const handleSaveNotes = () => {
    toast.success('Notes saved successfully');
    setNotes('');
  };

  const getCurrentPatientRecord = () => {
    return patientRecords.find(record => record.patientName === selectedPatient?.patientName);
  };

  const handleEditRecord = () => {
    const currentRecord = getCurrentPatientRecord();
    if (currentRecord) {
      setEditedRecord({ ...currentRecord });
      setIsEditingRecord(true);
    } else {
      // Create a new record for this patient
      const newRecord: PatientRecord = {
        patientName: selectedPatient?.patientName || '',
        vitals: {
          bloodPressure: '',
          heartRate: '',
          temperature: '',
          weight: ''
        },
        history: {
          allergies: '',
          medications: '',
          conditions: ''
        }
      };
      setEditedRecord(newRecord);
      setIsEditingRecord(true);
    }
  };

  const handleCancelEdit = () => {
    setIsEditingRecord(false);
    setEditedRecord(null);
  };

  const handleSaveRecord = () => {
    if (!editedRecord) return;

    const existingRecordIndex = patientRecords.findIndex(
      record => record.patientName === editedRecord.patientName
    );

    if (existingRecordIndex >= 0) {
      // Update existing record
      const updatedRecords = [...patientRecords];
      updatedRecords[existingRecordIndex] = editedRecord;
      setPatientRecords(updatedRecords);
    } else {
      // Add new record
      setPatientRecords([...patientRecords, editedRecord]);
    }

    setIsEditingRecord(false);
    setEditedRecord(null);
    toast.success('Patient record updated successfully');
  };

  const handleSaveAllergies = (allergies: Allergy[]) => {
    if (!selectedPatient) return;

    const existingRecordIndex = patientRecords.findIndex(
      record => record.patientName === selectedPatient.patientName
    );

    if (existingRecordIndex >= 0) {
      // Update existing record
      const updatedRecords = [...patientRecords];
      updatedRecords[existingRecordIndex] = {
        ...updatedRecords[existingRecordIndex],
        allergyList: allergies,
        history: {
          ...updatedRecords[existingRecordIndex].history,
          allergies: allergies.length > 0 
            ? allergies.map(a => a.name).join(', ')
            : 'None known'
        }
      };
      setPatientRecords(updatedRecords);
    } else {
      // Create new record if it doesn't exist
      const newRecord: PatientRecord = {
        patientName: selectedPatient.patientName,
        vitals: {
          bloodPressure: '',
          heartRate: '',
          temperature: '',
          weight: ''
        },
        history: {
          allergies: allergies.length > 0 
            ? allergies.map(a => a.name).join(', ')
            : 'None known',
          medications: '',
          conditions: ''
        },
        allergyList: allergies
      };
      setPatientRecords([...patientRecords, newRecord]);
    }

    toast.success('Allergies updated successfully');
  };

  const handleSendPrescription = () => {
    if (!newPrescription.patientName || !newPrescription.medication) {
      toast.error('Please fill in required fields');
      return;
    }

    const prescription: Prescription = {
      id: (prescriptions.length + 1).toString(),
      patientName: newPrescription.patientName,
      medication: newPrescription.medication,
      dosage: newPrescription.dosage,
      instructions: newPrescription.instructions,
      prescribedBy: user.name,
      pharmacy: newPrescription.pharmacy,
      status: 'sent',
      refillable: true
    };

    setPrescriptions(prev => [...prev, prescription]);
    setNewPrescription({ patientName: '', medication: '', dosage: '', instructions: '', pharmacy: '' });
    setShowNewPrescription(false);
    toast.success(`Prescription sent to ${newPrescription.pharmacy}`);
  };

  const renderRecordsPage = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Search and List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Patient Records</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search patients by name..."
                  value={patientSearchQuery}
                  onChange={(e) => setPatientSearchQuery(e.target.value)}
                  className="pl-10 bg-primary text-primary-foreground placeholder:text-gray-300"
                />
              </div>

              {/* Patient List */}
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredPatients.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    {patientSearchQuery ? 'No patients found' : 'No patients available'}
                  </p>
                ) : (
                  filteredPatients.map((patient) => {
                    const patientAppointment = appointments.find(apt => apt.patientName === patient.name);
                    const isSelected = selectedPatient?.patientName === patient.name;
                    
                    return (
                      <div
                        key={patient.name}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-primary/10 border-primary'
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => {
                          // Create a mock appointment object for patients without current appointments
                          const mockAppointment: Appointment = patientAppointment || {
                            id: 'temp-' + patient.name,
                            patientName: patient.name,
                            physicianName: user.name,
                            date: patient.lastVisit || '',
                            time: '',
                            status: 'completed',
                            type: 'consultation'
                          };
                          setSelectedPatient(mockAppointment);
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className={`font-medium ${
                              isSelected ? 'text-primary' : ''
                            }`}>{patient.name}</p>
                            {patient.lastVisit && (
                              <p className="text-sm text-gray-600">Last visit: {patient.lastVisit}</p>
                            )}
                            <div className="flex items-center gap-2 mt-1">
                              {patient.hasRecord && (
                                <Badge variant="secondary" className="text-xs">
                                  Has Records
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Record Panel */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Patient Record</span>
              </CardTitle>
              {selectedPatient && !isEditingRecord && (
                <Button size="sm" variant="outline" onClick={handleEditRecord}>
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              )}
              {isEditingRecord && (
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleSaveRecord}>
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {selectedPatient ? (
              <>
                <div className="mb-4 pb-4 border-b">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-primary">{selectedPatient.patientName}</p>
                      <p className="text-sm text-gray-600">{selectedPatient.time} - {selectedPatient.type}</p>
                    </div>
                  </div>
                </div>
                <Tabs defaultValue="vitals" className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <TabsList className="grid grid-cols-2" style={{ width: 'auto' }}>
                      <TabsTrigger value="vitals">Vitals</TabsTrigger>
                      <TabsTrigger value="history">History</TabsTrigger>
                    </TabsList>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowAllergyModal(true)}
                      className="flex items-center space-x-1"
                    >
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <span>Allergies</span>
                    </Button>
                  </div>
                  <TabsContent value="vitals" className="space-y-4">
                    {isEditingRecord && editedRecord ? (
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm">Blood Pressure</Label>
                          <Input
                            placeholder="e.g., 120/80 mmHg"
                            value={editedRecord.vitals.bloodPressure}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, bloodPressure: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Heart Rate</Label>
                          <Input
                            placeholder="e.g., 72 bpm"
                            value={editedRecord.vitals.heartRate}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, heartRate: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Temperature</Label>
                          <Input
                            placeholder="e.g., 98.6°F"
                            value={editedRecord.vitals.temperature}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, temperature: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Weight</Label>
                          <Input
                            placeholder="e.g., 165 lbs"
                            value={editedRecord.vitals.weight}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, weight: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm space-y-2">
                        <p><span className="font-medium">BP:</span> {getCurrentPatientRecord()?.vitals.bloodPressure || 'Not recorded'}</p>
                        <p><span className="font-medium">HR:</span> {getCurrentPatientRecord()?.vitals.heartRate || 'Not recorded'}</p>
                        <p><span className="font-medium">Temp:</span> {getCurrentPatientRecord()?.vitals.temperature || 'Not recorded'}</p>
                        <p><span className="font-medium">Weight:</span> {getCurrentPatientRecord()?.vitals.weight || 'Not recorded'}</p>
                      </div>
                    )}
                  </TabsContent>
                  <TabsContent value="history" className="space-y-4">
                    {isEditingRecord && editedRecord ? (
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm">Allergies</Label>
                          <Input
                            placeholder="e.g., None known"
                            value={editedRecord.history.allergies}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, allergies: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Current Medications</Label>
                          <Input
                            placeholder="e.g., Lisinopril 10mg"
                            value={editedRecord.history.medications}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, medications: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Medical Conditions</Label>
                          <Input
                            placeholder="e.g., Hypertension"
                            value={editedRecord.history.conditions}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, conditions: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm space-y-2">
                        <p><span className="font-medium">Medications:</span> {getCurrentPatientRecord()?.history.medications || 'Not recorded'}</p>
                        <p><span className="font-medium">Conditions:</span> {getCurrentPatientRecord()?.history.conditions || 'Not recorded'}</p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
                {!isEditingRecord && (
                  <div className="mt-6 space-y-4">
                    <Label>Clinical Notes for {selectedPatient.patientName}</Label>
                    <Textarea
                      placeholder="Enter clinical notes..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={4}
                    />
                    <Button onClick={handleSaveNotes} className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save Notes
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-gray-500">Select a patient to view records</p>
            )}
          </CardContent>
        </Card>

        {/* Allergy Modal for Records Page */}
        {selectedPatient && (
          <AllergyModal
            isOpen={showAllergyModal}
            onClose={() => setShowAllergyModal(false)}
            allergies={getCurrentPatientRecord()?.allergyList || []}
            onSave={handleSaveAllergies}
            patientName={selectedPatient.patientName}
          />
        )}
      </div>
    );
  };

  const renderPrescriptions = () => {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Prescription Management</h2>
          <Button onClick={() => setShowNewPrescription(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Prescription
          </Button>
        </div>

        {showNewPrescription && (
          <Card>
            <CardHeader>
              <CardTitle>New Prescription</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Patient</Label>
                  <Select 
                    value={newPrescription.patientName} 
                    onValueChange={(value) => setNewPrescription(prev => ({ ...prev, patientName: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="John Patient">John Patient</SelectItem>
                      <SelectItem value="Jane Smith">Jane Smith</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Medication</Label>
                  <Input
                    placeholder="Medication name"
                    value={newPrescription.medication}
                    onChange={(e) => setNewPrescription(prev => ({ ...prev, medication: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Dosage</Label>
                  <Input
                    placeholder="e.g., 500mg"
                    value={newPrescription.dosage}
                    onChange={(e) => setNewPrescription(prev => ({ ...prev, dosage: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Pharmacy</Label>
                  <Select 
                    value={newPrescription.pharmacy} 
                    onValueChange={(value) => setNewPrescription(prev => ({ ...prev, pharmacy: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select pharmacy" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CVS Pharmacy">CVS Pharmacy</SelectItem>
                      <SelectItem value="Walgreens">Walgreens</SelectItem>
                      <SelectItem value="Rite Aid">Rite Aid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Instructions</Label>
                <Textarea
                  placeholder="Instructions for patient"
                  value={newPrescription.instructions}
                  onChange={(e) => setNewPrescription(prev => ({ ...prev, instructions: e.target.value }))}
                />
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleSendPrescription}>
                  <Send className="w-4 h-4 mr-2" />
                  Send to Pharmacy
                </Button>
                <Button variant="outline" onClick={() => setShowNewPrescription(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Recent Prescriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {prescriptions.filter(p => p.prescribedBy === user.name).map((prescription) => (
                <div key={prescription.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{prescription.patientName}</p>
                      <p className="text-sm text-gray-600">{prescription.medication} - {prescription.dosage}</p>
                      <p className="text-sm text-gray-500">{prescription.pharmacy}</p>
                    </div>
                    <Badge variant="secondary">{prescription.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const handlePhysicianBookAppointment = (appointmentData: {
    patientName: string;
    date: string;
    time: string;
    type: 'consultation' | 'follow-up' | 'emergency';
  }) => {
    const newAppointment: Appointment = {
      id: (appointments.length + 1).toString(),
      patientName: appointmentData.patientName,
      physicianName: user.name,
      date: appointmentData.date,
      time: appointmentData.time,
      status: 'scheduled',
      type: appointmentData.type
    };

    setAppointments(prev => [...prev, newAppointment]);
    toast.success('Appointment booked successfully!');
  };

  const renderPatients = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PhysicianBookAppointmentForm onBookAppointment={handlePhysicianBookAppointment} />
        
        <div className="space-y-6">
          {/* Today's Appointments in Patients Tab */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Today's Appointments</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {todaysAppointments.length === 0 ? (
                <p className="text-gray-500">No appointments today</p>
              ) : (
                todaysAppointments.map((appointment) => (
                  <div 
                    key={appointment.id} 
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedPatient?.id === appointment.id 
                        ? 'bg-primary/10 border-primary' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedPatient(appointment)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className={`font-medium ${
                          selectedPatient?.id === appointment.id ? 'text-primary' : ''
                        }`}>{appointment.patientName}</p>
                        <p className="text-sm text-gray-600">{appointment.time}</p>
                        <Badge variant="outline" className="mt-1">
                          {appointment.type}
                        </Badge>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge variant="default">
                          {appointment.status}
                        </Badge>
                        {onJoinCall && appointment.status === 'scheduled' && (
                          <Button 
                            size="sm" 
                            onClick={(e) => {
                              e.stopPropagation();
                              onJoinCall(appointment);
                            }}
                            className="bg-[rgba(66,78,97,1)] hover:bg-primary/90"
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Join Video Call
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderDashboard = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Today's Appointments</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {todaysAppointments.length === 0 ? (
                <p className="text-gray-500">No appointments today</p>
              ) : (
                todaysAppointments.map((appointment) => (
                  <div 
                    key={appointment.id} 
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedPatient?.id === appointment.id 
                        ? 'bg-primary/10 border-primary' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedPatient(appointment)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className={`font-medium ${
                          selectedPatient?.id === appointment.id ? 'text-primary' : ''
                        }`}>{appointment.patientName}</p>
                        <p className="text-sm text-gray-600">{appointment.time}</p>
                        <Badge variant="outline" className="mt-1">
                          {appointment.type}
                        </Badge>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge variant="default">
                          {appointment.status}
                        </Badge>
                        {onJoinCall && appointment.status === 'scheduled' && (
                          <Button 
                            size="sm" 
                            onClick={(e) => {
                              e.stopPropagation();
                              onJoinCall(appointment);
                            }}
                            className="bg-[rgba(66,78,97,1)] hover:bg-primary/90"
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Join Video Call
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Patient Record Panel */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Patient Record</span>
              </CardTitle>
              {selectedPatient && !isEditingRecord && (
                <Button size="sm" variant="outline" onClick={handleEditRecord}>
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              )}
              {isEditingRecord && (
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleSaveRecord}>
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {selectedPatient ? (
              <>
                <div className="mb-4 pb-4 border-b">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-primary">{selectedPatient.patientName}</p>
                      <p className="text-sm text-gray-600">{selectedPatient.time} - {selectedPatient.type}</p>
                    </div>
                  </div>
                </div>
                <Tabs defaultValue="vitals" className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <TabsList className="grid grid-cols-2" style={{ width: 'auto' }}>
                      <TabsTrigger value="vitals">Vitals</TabsTrigger>
                      <TabsTrigger value="history">History</TabsTrigger>
                    </TabsList>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowAllergyModal(true)}
                      className="flex items-center space-x-1"
                    >
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <span>Allergies</span>
                    </Button>
                  </div>
                  <TabsContent value="vitals" className="space-y-4">
                    {isEditingRecord && editedRecord ? (
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm">Blood Pressure</Label>
                          <Input
                            placeholder="e.g., 120/80 mmHg"
                            value={editedRecord.vitals.bloodPressure}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, bloodPressure: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Heart Rate</Label>
                          <Input
                            placeholder="e.g., 72 bpm"
                            value={editedRecord.vitals.heartRate}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, heartRate: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Temperature</Label>
                          <Input
                            placeholder="e.g., 98.6°F"
                            value={editedRecord.vitals.temperature}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, temperature: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Weight</Label>
                          <Input
                            placeholder="e.g., 165 lbs"
                            value={editedRecord.vitals.weight}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              vitals: { ...editedRecord.vitals, weight: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm space-y-2">
                        <p><span className="font-medium">BP:</span> {getCurrentPatientRecord()?.vitals.bloodPressure || 'Not recorded'}</p>
                        <p><span className="font-medium">HR:</span> {getCurrentPatientRecord()?.vitals.heartRate || 'Not recorded'}</p>
                        <p><span className="font-medium">Temp:</span> {getCurrentPatientRecord()?.vitals.temperature || 'Not recorded'}</p>
                        <p><span className="font-medium">Weight:</span> {getCurrentPatientRecord()?.vitals.weight || 'Not recorded'}</p>
                      </div>
                    )}
                  </TabsContent>
                  <TabsContent value="history" className="space-y-4">
                    {isEditingRecord && editedRecord ? (
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm">Allergies</Label>
                          <Input
                            placeholder="e.g., None known"
                            value={editedRecord.history.allergies}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, allergies: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Current Medications</Label>
                          <Input
                            placeholder="e.g., Lisinopril 10mg"
                            value={editedRecord.history.medications}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, medications: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Medical Conditions</Label>
                          <Input
                            placeholder="e.g., Hypertension"
                            value={editedRecord.history.conditions}
                            onChange={(e) => setEditedRecord({
                              ...editedRecord,
                              history: { ...editedRecord.history, conditions: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm space-y-2">
                        <p><span className="font-medium">Medications:</span> {getCurrentPatientRecord()?.history.medications || 'Not recorded'}</p>
                        <p><span className="font-medium">Conditions:</span> {getCurrentPatientRecord()?.history.conditions || 'Not recorded'}</p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
                {!isEditingRecord && (
                  <div className="mt-6 space-y-4">
                    <Label>Clinical Notes for {selectedPatient.patientName}</Label>
                    <Textarea
                      placeholder="Enter clinical notes..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={4}
                    />
                    <Button onClick={handleSaveNotes} className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save Notes
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-gray-500">Select a patient to view records</p>
            )}
          </CardContent>
        </Card>

        {/* Allergy Modal for Patients Page */}
        {selectedPatient && (
          <AllergyModal
            isOpen={showAllergyModal}
            onClose={() => setShowAllergyModal(false)}
            allergies={getCurrentPatientRecord()?.allergyList || []}
            onSave={handleSaveAllergies}
            patientName={selectedPatient.patientName}
          />
        )}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return renderPatients();
      case 'prescriptions':
        return renderPrescriptions();
      case 'records':
        return renderRecordsPage();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar
        userRole={user.role}
        userName={user.name}
        activeItem={activeTab}
        onItemClick={setActiveTab}
        onLogout={onLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="Physician Dashboard"
          userName={user.name}
          showSearch={true}
          notificationCount={1}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}