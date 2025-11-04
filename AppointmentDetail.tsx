import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { X, Edit, Calendar, Clock, User, Stethoscope, Save } from 'lucide-react';
import { Appointment } from '../App';
import { toast } from 'sonner@2.0.3';

interface AppointmentDetailProps {
  appointment: Appointment;
  onClose: () => void;
  onSave?: (updatedAppointment: Appointment) => void;
}

export function AppointmentDetail({ appointment, onClose, onSave }: AppointmentDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAppointment, setEditedAppointment] = useState<Appointment>(appointment);

  const handleSave = () => {
    if (onSave) {
      onSave(editedAppointment);
      toast.success('Appointment updated successfully');
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedAppointment(appointment);
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-lg mx-4 shadow-2xl">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>{isEditing ? 'Edit Appointment' : 'Appointment Details'}</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Appointment Info */}
          <div className="space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="patientName">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-600" />
                      <span>Patient</span>
                    </div>
                  </Label>
                  <Input
                    id="patientName"
                    value={editedAppointment.patientName}
                    onChange={(e) => setEditedAppointment({ ...editedAppointment, patientName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="physicianName">
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="w-4 h-4 text-gray-600" />
                      <span>Provider</span>
                    </div>
                  </Label>
                  <Input
                    id="physicianName"
                    value={editedAppointment.physicianName}
                    onChange={(e) => setEditedAppointment({ ...editedAppointment, physicianName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span>Date</span>
                    </div>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={editedAppointment.date}
                    onChange={(e) => setEditedAppointment({ ...editedAppointment, date: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-600" />
                      <span>Time</span>
                    </div>
                  </Label>
                  <Input
                    id="time"
                    value={editedAppointment.time}
                    onChange={(e) => setEditedAppointment({ ...editedAppointment, time: e.target.value })}
                    placeholder="e.g., 10:00 AM"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Patient</p>
                    <p className="font-medium">{appointment.patientName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Stethoscope className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Provider</p>
                    <p className="font-medium">{appointment.physicianName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-medium">{appointment.date}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Time</p>
                    <p className="font-medium">{appointment.time}</p>
                  </div>
                </div>
              </>
            )}
          </div>

          <Separator />

          {/* Status and Type */}
          {isEditing ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={editedAppointment.status}
                  onValueChange={(value: 'scheduled' | 'completed' | 'cancelled') => 
                    setEditedAppointment({ ...editedAppointment, status: value })
                  }
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={editedAppointment.type}
                  onValueChange={(value: 'consultation' | 'follow-up' | 'emergency') => 
                    setEditedAppointment({ ...editedAppointment, type: value })
                  }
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
          ) : (
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <Badge 
                  variant={appointment.status === 'scheduled' ? 'default' : 'secondary'}
                  className="capitalize"
                >
                  {appointment.status}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Type</p>
                <Badge variant="outline" className="capitalize">
                  {appointment.type}
                </Badge>
              </div>
            </div>
          )}

          {!isEditing && (
            <>
              <Separator />

              {/* Notes Section */}
              <div>
                <p className="text-sm text-gray-600 mb-2">Clinical Notes</p>
                <div className="bg-gray-50 p-3 rounded-md">
                  <p className="text-sm text-gray-700">
                    {appointment.type === 'consultation' 
                      ? 'Initial consultation for new patient. Review medical history and current symptoms.'
                      : appointment.type === 'follow-up'
                      ? 'Follow-up appointment to review treatment progress and adjust medication if needed.'
                      : 'Emergency consultation - patient experiencing acute symptoms.'
                    }
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-4">
            {isEditing ? (
              <>
                <Button className="flex-1" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button className="flex-1" onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Appointment
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}