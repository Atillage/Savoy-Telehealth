import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { X } from 'lucide-react';
import { User } from '../App';

interface BookAppointmentFormProps {
  onSave: (appointment: {
    physicianName: string;
    date: string;
    time: string;
    type: 'consultation' | 'follow-up' | 'emergency';
  }) => void;
  onCancel: () => void;
  user: User;
}

export function BookAppointmentForm({ onSave, onCancel, user }: BookAppointmentFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedPhysician, setSelectedPhysician] = useState<string>('');
  const [appointmentType, setAppointmentType] = useState<'consultation' | 'follow-up' | 'emergency'>('consultation');

  // Mock available physicians
  const physicians = [
    'Dr. Sarah Wilson',
    'Dr. Michael Chen',
    'Dr. Emily Rodriguez',
    'Dr. James Anderson'
  ];

  // Available time slots
  const timeSlots = [
    '9:00 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '2:00 PM',
    '2:30 PM',
    '3:00 PM',
    '3:30 PM',
    '4:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !selectedPhysician) {
      alert('Please fill in all fields');
      return;
    }

    const formattedDate = selectedDate.toISOString().split('T')[0];
    
    onSave({
      physicianName: selectedPhysician,
      date: formattedDate,
      time: selectedTime,
      type: appointmentType
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Book New Appointment</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Physician Selection */}
            <div className="space-y-2">
              <Label>Select Physician</Label>
              <Select value={selectedPhysician} onValueChange={setSelectedPhysician}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a physician" />
                </SelectTrigger>
                <SelectContent>
                  {physicians.map((physician) => (
                    <SelectItem key={physician} value={physician}>
                      {physician}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Appointment Type */}
            <div className="space-y-2">
              <Label>Appointment Type</Label>
              <Select 
                value={appointmentType} 
                onValueChange={(value) => setAppointmentType(value as 'consultation' | 'follow-up' | 'emergency')}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <Label>Select Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
                disabled={(date) => date < new Date()}
              />
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label>Available Time Slots</Label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    type="button"
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                    className={selectedTime === time ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {time}
                  </Button>
                ))}
              </div>
              {selectedTime && (
                <p className="text-sm text-muted-foreground mt-2">
                  Selected: {selectedTime}
                </p>
              )}
            </div>

            {/* Summary */}
            {selectedDate && selectedTime && selectedPhysician && (
              <div className="bg-muted rounded-lg p-4 space-y-2">
                <p className="font-medium">Appointment Summary:</p>
                <div className="text-sm space-y-1">
                  <p><span className="text-muted-foreground">Physician:</span> {selectedPhysician}</p>
                  <p><span className="text-muted-foreground">Date:</span> {selectedDate.toLocaleDateString()}</p>
                  <p><span className="text-muted-foreground">Time:</span> {selectedTime}</p>
                  <p><span className="text-muted-foreground">Type:</span> <Badge variant="outline">{appointmentType}</Badge></p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <Button
                type="submit"
                className="flex-1"
                disabled={!selectedDate || !selectedTime || !selectedPhysician}
              >
                Confirm Appointment
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
