import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff,
  Volume2,
  VolumeX,
  Monitor,
  Camera,
  Settings,
  FileText,
  Clock,
  User,
  Heart,
  Activity,
  Thermometer,
  Stethoscope,
  Save,
  Send,
  MessageCircle,
  Calendar,
  Pill
} from 'lucide-react';
import { Appointment, User as UserType } from '../App';
import { toast } from 'sonner@2.0.3';
import { ChatPanel, ChatMessage } from './ChatPanel';

interface PatientVideoCallScreenProps {
  appointment: Appointment | null;
  platform: 'zoom' | 'whatsapp' | null;
  currentUser: UserType;
  onEndCall: () => void;
}

export function PatientVideoCallScreen({ 
  appointment, 
  platform, 
  currentUser, 
  onEndCall 
}: PatientVideoCallScreenProps) {
  const [callDuration, setCallDuration] = useState(0);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [activeTab, setActiveTab] = useState('notes');
  const [callNotes, setCallNotes] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [vitals, setVitals] = useState({
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    weight: '',
    notes: ''
  });
  const [isPrescriptionDialogOpen, setIsPrescriptionDialogOpen] = useState(false);
  const [isFollowupDialogOpen, setIsFollowupDialogOpen] = useState(false);
  const [prescriptionForm, setPrescriptionForm] = useState({
    medication: '',
    dosage: '',
    frequency: '',
    duration: '',
    instructions: '',
    pharmacy: '',
    refillable: false
  });
  const [followupForm, setFollowupForm] = useState({
    date: '',
    time: '',
    type: 'follow-up' as 'consultation' | 'follow-up' | 'emergency',
    reason: ''
  });

  // Mock patient vitals and info
  const patientInfo = {
    name: appointment?.patientName || 'Patient',
    age: 45,
    conditions: ['Hypertension', 'Diabetes Type 2'],
    allergies: ['Penicillin'],
    currentMedications: ['Lisinopril 10mg', 'Metformin 500mg']
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveNotes = () => {
    toast.success('Call notes saved successfully');
  };

  const handleSaveVitals = () => {
    toast.success('Patient vitals updated');
  };

  const handleEndCall = () => {
    if (callNotes.trim()) {
      toast.success('Call completed and notes saved');
    }
    onEndCall();
  };

  const handleVideoToggle = () => {
    const newState = !isVideoOn;
    setIsVideoOn(newState);
    console.log('Camera toggled:', newState ? 'on' : 'off');
    toast.success(newState ? 'Camera turned on' : 'Camera turned off');
  };

  const handleMicToggle = () => {
    const newState = !isMicOn;
    setIsMicOn(newState);
    console.log('Microphone toggled:', newState ? 'on' : 'off');
    toast.success(newState ? 'Microphone unmuted' : 'Microphone muted');
  };

  const handleSpeakerToggle = () => {
    const newState = !isSpeakerOn;
    setIsSpeakerOn(newState);
    console.log('Speaker toggled:', newState ? 'on' : 'off');
    toast.success(newState ? 'Speaker turned on' : 'Speaker muted');
  };

  const handleScreenShareToggle = () => {
    const newState = !isScreenSharing;
    setIsScreenSharing(newState);
    console.log('Screen sharing toggled:', newState ? 'started' : 'stopped');
    toast.success(newState ? 'Screen sharing started' : 'Screen sharing stopped');
  };

  const handleSettings = () => {
    console.log('Settings button clicked');
    toast.info('Settings menu coming soon');
  };

  const handleSendPrescription = () => {
    setIsPrescriptionDialogOpen(true);
  };

  const handleScheduleFollowup = () => {
    setIsFollowupDialogOpen(true);
  };

  const handleSubmitPrescription = () => {
    if (!prescriptionForm.medication || !prescriptionForm.dosage || !prescriptionForm.pharmacy) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Prescription sent to pharmacy successfully');
    setIsPrescriptionDialogOpen(false);
    setPrescriptionForm({
      medication: '',
      dosage: '',
      frequency: '',
      duration: '',
      instructions: '',
      pharmacy: '',
      refillable: false
    });
  };

  const handleSubmitFollowup = () => {
    if (!followupForm.date || !followupForm.time) {
      toast.error('Please select date and time');
      return;
    }
    toast.success('Follow-up appointment scheduled successfully');
    setIsFollowupDialogOpen(false);
    setFollowupForm({
      date: '',
      time: '',
      type: 'follow-up',
      reason: ''
    });
  };

  const handleChatToggle = () => {
    setIsChatOpen(!isChatOpen);
    console.log('Chat toggled:', !isChatOpen);
  };

  const handleSendMessage = (message: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser.name,
      senderRole: 'physician',
      message,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
    toast.success('Message sent');
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header Bar */}
      <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium">Video Consultation</span>
          </div>
          <Badge variant="secondary" className="bg-primary text-primary-foreground">
            {platform?.toUpperCase()}
          </Badge>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(callDuration)}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-medium">{patientInfo.name}</p>
          <p className="text-sm text-gray-300">{appointment?.type} • {appointment?.time}</p>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Video Area */}
        <div className={`bg-black relative ${isChatOpen ? 'flex-[2]' : 'flex-1'}`}>
          <div className="h-full flex flex-col">
            {/* Main Patient Video */}
            <div className="flex-1 relative bg-gray-900 flex items-center justify-center">
              <div className="relative w-full h-full bg-gray-800 rounded-lg overflow-hidden">
                {isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                        <User className="w-16 h-16" />
                      </div>
                      <p className="text-xl font-medium">{patientInfo.name}</p>
                      <p className="text-gray-300">Patient Video Active</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <div className="text-center text-gray-300">
                      <VideoOff className="w-16 h-16 mx-auto mb-4" />
                      <p>Video is off</p>
                    </div>
                  </div>
                )}
                
                {/* Patient Status Overlay */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-green-600 text-white">
                    {patientInfo.name} - Connected
                  </Badge>
                </div>

                {/* Audio Indicator */}
                {!isMicOn && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-red-600 text-white px-2 py-1 rounded flex items-center space-x-1">
                      <MicOff className="w-4 h-4" />
                      <span className="text-sm">Muted</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Physician Self View */}
            <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-600">
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium">{currentUser.name}</p>
                </div>
              </div>
              <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs">
                  You
                </Badge>
              </div>
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-50">
            <Button
              size="sm"
              variant={isVideoOn ? "secondary" : "destructive"}
              onClick={handleVideoToggle}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </Button>
            <Button
              size="sm"
              variant={isMicOn ? "secondary" : "destructive"}
              onClick={handleMicToggle}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </Button>
            <Button
              size="sm"
              variant={isSpeakerOn ? "secondary" : "destructive"}
              onClick={handleSpeakerToggle}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              {isSpeakerOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </Button>
            <Button
              size="sm"
              variant={isScreenSharing ? "default" : "outline"}
              onClick={handleScreenShareToggle}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              <Monitor className="w-5 h-5" />
            </Button>
            <Button
              size="sm"
              variant={isChatOpen ? "default" : "outline"}
              onClick={handleChatToggle}
              className="rounded-full w-12 h-12 cursor-pointer relative"
              type="button"
            >
              <MessageCircle className="w-5 h-5" />
              {chatMessages.length > 0 && !isChatOpen && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {chatMessages.length}
                </span>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSettings}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={handleEndCall}
              className="rounded-full w-12 h-12 cursor-pointer"
              type="button"
            >
              <PhoneOff className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Chat Panel */}
        {isChatOpen && (
          <div className="w-96 flex-shrink-0">
            <ChatPanel
              messages={chatMessages}
              currentUserName={currentUser.name}
              currentUserRole="physician"
              onSendMessage={handleSendMessage}
              onClose={() => setIsChatOpen(false)}
              isOpen={isChatOpen}
            />
          </div>
        )}

        {/* Right Panel - Patient Info & Tools */}
        <div className="w-96 bg-card border-l border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold text-lg flex items-center space-x-2 text-foreground">
              <User className="w-5 h-5" />
              <span>Patient Information</span>
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-3 m-4 mb-2">
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="vitals">Vitals</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
              
              <div className="flex-1 px-4 pb-4">
                <TabsContent value="notes" className="space-y-4 h-full flex flex-col">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>Call Notes</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label>Consultation Notes</Label>
                        <Textarea
                          placeholder="Enter consultation notes..."
                          value={callNotes}
                          onChange={(e) => setCallNotes(e.target.value)}
                          rows={8}
                          className="mt-1"
                        />
                      </div>
                      <Button onClick={handleSaveNotes} className="w-full">
                        <Save className="w-4 h-4 mr-2" />
                        Save Notes
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={handleSendPrescription}>
                        <Send className="w-4 h-4 mr-2" />
                        Send Prescription
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={handleScheduleFollowup}>
                        <Clock className="w-4 h-4 mr-2" />
                        Schedule Follow-up
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="vitals" className="space-y-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center space-x-2">
                        <Activity className="w-4 h-4" />
                        <span>Current Vitals</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-sm">Blood Pressure</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <Heart className="w-4 h-4 text-red-500" />
                            <input
                              type="text"
                              placeholder="120/80"
                              value={vitals.bloodPressure}
                              onChange={(e) => setVitals({...vitals, bloodPressure: e.target.value})}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm">Heart Rate</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <Activity className="w-4 h-4 text-primary" />
                            <input
                              type="text"
                              placeholder="72 bpm"
                              value={vitals.heartRate}
                              onChange={(e) => setVitals({...vitals, heartRate: e.target.value})}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm">Temperature</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <Thermometer className="w-4 h-4 text-orange-500" />
                            <input
                              type="text"
                              placeholder="98.6°F"
                              value={vitals.temperature}
                              onChange={(e) => setVitals({...vitals, temperature: e.target.value})}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm">Weight</Label>
                          <input
                            type="text"
                            placeholder="165 lbs"
                            value={vitals.weight}
                            onChange={(e) => setVitals({...vitals, weight: e.target.value})}
                            className="border rounded px-2 py-1 text-sm w-full mt-1"
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm">Notes</Label>
                        <Textarea
                          placeholder="Vital signs notes..."
                          value={vitals.notes}
                          onChange={(e) => setVitals({...vitals, notes: e.target.value})}
                          rows={3}
                          className="mt-1 text-sm"
                        />
                      </div>
                      <Button onClick={handleSaveVitals} className="w-full" size="sm">
                        <Save className="w-4 h-4 mr-2" />
                        Update Vitals
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Patient History</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Medical Conditions</Label>
                        <div className="mt-2 space-y-1">
                          {patientInfo.conditions.map((condition, index) => (
                            <Badge key={index} variant="secondary" className="mr-2">
                              {condition}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <Label className="text-sm font-medium">Allergies</Label>
                        <div className="mt-2 space-y-1">
                          {patientInfo.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="mr-2">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Current Medications</Label>
                        <div className="mt-2 space-y-2">
                          {patientInfo.currentMedications.map((medication, index) => (
                            <div key={index} className="text-sm bg-muted p-2 rounded">
                              {medication}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Recent Lab Results</Label>
                        <div className="mt-2 text-sm space-y-1">
                          <div className="flex justify-between">
                            <span>Glucose:</span>
                            <span>95 mg/dL</span>
                          </div>
                          <div className="flex justify-between">
                            <span>A1C:</span>
                            <span>6.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Cholesterol:</span>
                            <span>180 mg/dL</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Send Prescription Dialog */}
      <Dialog open={isPrescriptionDialogOpen} onOpenChange={setIsPrescriptionDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Pill className="w-5 h-5" />
              <span>Send Prescription</span>
            </DialogTitle>
            <DialogDescription>
              Fill out the prescription details to send to the pharmacy
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm"><span className="font-medium">Patient:</span> {patientInfo.name}</p>
              <p className="text-sm text-muted-foreground mt-1">
                <span className="font-medium text-destructive">Allergies:</span> {patientInfo.allergies.join(', ')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Medication Name *</Label>
                <Input
                  placeholder="e.g., Amoxicillin"
                  value={prescriptionForm.medication}
                  onChange={(e) => setPrescriptionForm({...prescriptionForm, medication: e.target.value})}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label>Dosage *</Label>
                <Input
                  placeholder="e.g., 500mg"
                  value={prescriptionForm.dosage}
                  onChange={(e) => setPrescriptionForm({...prescriptionForm, dosage: e.target.value})}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Frequency</Label>
                <Select 
                  value={prescriptionForm.frequency}
                  onValueChange={(value) => setPrescriptionForm({...prescriptionForm, frequency: value})}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once-daily">Once daily</SelectItem>
                    <SelectItem value="twice-daily">Twice daily</SelectItem>
                    <SelectItem value="three-times">Three times daily</SelectItem>
                    <SelectItem value="four-times">Four times daily</SelectItem>
                    <SelectItem value="as-needed">As needed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Duration</Label>
                <Input
                  placeholder="e.g., 7 days"
                  value={prescriptionForm.duration}
                  onChange={(e) => setPrescriptionForm({...prescriptionForm, duration: e.target.value})}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Pharmacy *</Label>
                <Select 
                  value={prescriptionForm.pharmacy}
                  onValueChange={(value) => setPrescriptionForm({...prescriptionForm, pharmacy: value})}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select pharmacy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CVS Pharmacy">CVS Pharmacy</SelectItem>
                    <SelectItem value="Walgreens">Walgreens</SelectItem>
                    <SelectItem value="Rite Aid">Rite Aid</SelectItem>
                    <SelectItem value="Walmart Pharmacy">Walmart Pharmacy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <Label>Instructions</Label>
                <Textarea
                  placeholder="Special instructions for the patient..."
                  value={prescriptionForm.instructions}
                  onChange={(e) => setPrescriptionForm({...prescriptionForm, instructions: e.target.value})}
                  rows={3}
                  className="mt-1"
                />
              </div>

              <div className="col-span-2 flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="refillable"
                  checked={prescriptionForm.refillable}
                  onChange={(e) => setPrescriptionForm({...prescriptionForm, refillable: e.target.checked})}
                  className="rounded"
                />
                <Label htmlFor="refillable" className="cursor-pointer">Allow refills</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPrescriptionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitPrescription}>
              <Send className="w-4 h-4 mr-2" />
              Send to Pharmacy
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Follow-up Dialog */}
      <Dialog open={isFollowupDialogOpen} onOpenChange={setIsFollowupDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Schedule Follow-up Appointment</span>
            </DialogTitle>
            <DialogDescription>
              Schedule a follow-up appointment for this patient
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm"><span className="font-medium">Patient:</span> {patientInfo.name}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={followupForm.date}
                  onChange={(e) => setFollowupForm({...followupForm, date: e.target.value})}
                  className="mt-1"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <Label>Time *</Label>
                <Select 
                  value={followupForm.time}
                  onValueChange={(value) => setFollowupForm({...followupForm, time: value})}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00 AM">09:00 AM</SelectItem>
                    <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                    <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                    <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                    <SelectItem value="01:00 PM">01:00 PM</SelectItem>
                    <SelectItem value="02:00 PM">02:00 PM</SelectItem>
                    <SelectItem value="03:00 PM">03:00 PM</SelectItem>
                    <SelectItem value="04:00 PM">04:00 PM</SelectItem>
                    <SelectItem value="05:00 PM">05:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <Label>Appointment Type</Label>
                <Select 
                  value={followupForm.type}
                  onValueChange={(value) => setFollowupForm({...followupForm, type: value as 'consultation' | 'follow-up' | 'emergency'})}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <Label>Reason for Visit</Label>
                <Textarea
                  placeholder="Brief description of the follow-up reason..."
                  value={followupForm.reason}
                  onChange={(e) => setFollowupForm({...followupForm, reason: e.target.value})}
                  rows={3}
                  className="mt-1"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFollowupDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitFollowup}>
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}