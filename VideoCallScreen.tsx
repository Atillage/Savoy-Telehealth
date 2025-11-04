import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Phone, 
  PhoneOff, 
  Monitor, 
  MessageCircle,
  Settings,
  Users
} from 'lucide-react';
import { Appointment } from '../App';
import { toast } from 'sonner@2.0.3';
import { ChatPanel, ChatMessage } from './ChatPanel';

interface VideoCallScreenProps {
  appointment: Appointment | null;
  platform: 'zoom' | 'whatsapp' | null;
  onEndCall: () => void;
}

export function VideoCallScreen({ appointment, platform, onEndCall }: VideoCallScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleMuteToggle = () => {
    const newState = !isMuted;
    setIsMuted(newState);
    console.log('Microphone toggled:', newState ? 'muted' : 'unmuted');
    toast.success(newState ? 'Microphone muted' : 'Microphone unmuted');
  };

  const handleVideoToggle = () => {
    const newState = !isVideoOn;
    setIsVideoOn(newState);
    console.log('Video toggled:', newState ? 'on' : 'off');
    toast.success(newState ? 'Camera turned on' : 'Camera turned off');
  };

  const handleScreenShare = () => {
    const newState = !isScreenSharing;
    setIsScreenSharing(newState);
    console.log('Screen sharing toggled:', newState ? 'started' : 'stopped');
    toast.success(newState ? 'Screen sharing started' : 'Screen sharing stopped');
  };

  const handleOpenChat = () => {
    setIsChatOpen(!isChatOpen);
    console.log('Chat toggled:', !isChatOpen);
  };

  const handleSendMessage = (message: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: appointment?.patientName || 'You',
      senderRole: 'patient',
      message,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
    toast.success('Message sent');
  };

  const handleSettings = () => {
    console.log('Settings button clicked');
    toast.info('Settings menu coming soon');
  };

  const platformStyles = {
    zoom: {
      primary: 'bg-blue-600 hover:bg-blue-700',
      secondary: 'bg-blue-100 text-blue-800',
      accent: 'border-blue-200'
    },
    whatsapp: {
      primary: 'bg-green-600 hover:bg-green-700',
      secondary: 'bg-green-100 text-green-800',
      accent: 'border-green-200'
    }
  };

  const currentStyle = platformStyles[platform || 'zoom'];

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Badge className={currentStyle.secondary}>
              {platform === 'zoom' ? 'Zoom' : 'WhatsApp'} Call
            </Badge>
            {appointment && (
              <div>
                <h2 className="font-medium">{appointment.patientName}</h2>
                <p className="text-sm text-gray-300">with {appointment.physicianName}</p>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">Duration: {formatDuration(callDuration)}</span>
            <Badge variant="secondary">
              {appointment?.type || 'consultation'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main Video Window */}
        <div className={`flex-1 relative ${isChatOpen ? 'flex-[2]' : ''}`}>
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Video className="w-16 h-16" />
              </div>
              <h3 className="text-xl font-medium mb-2">
                {appointment?.physicianName || 'Dr. Wilson'}
              </h3>
              <p className="text-gray-300">Main video feed</p>
            </div>
          </div>

          {/* Self Video (Picture-in-Picture) */}
          <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg border-2 border-gray-600">
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                  {isVideoOn ? <Video className="w-8 h-8" /> : <VideoOff className="w-8 h-8" />}
                </div>
                <p className="text-sm">You</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        {isChatOpen && (
          <div className="w-96 flex-shrink-0">
            <ChatPanel
              messages={chatMessages}
              currentUserName={appointment?.patientName || 'You'}
              currentUserRole="patient"
              onSendMessage={handleSendMessage}
              onClose={() => setIsChatOpen(false)}
              isOpen={isChatOpen}
            />
          </div>
        )}

        {/* Sidebar for WhatsApp style or Zoom participants */}
        {platform === 'zoom' && !isChatOpen && (
          <div className="w-80 bg-gray-800 border-l border-gray-700">
            <div className="p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Participants (2)
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Video className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{appointment?.physicianName || 'Dr. Wilson'}</span>
                  <Badge variant="secondary" className="text-xs">Host</Badge>
                </div>
                <div className="flex items-center space-x-3 text-white">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  </div>
                  <span className="text-sm">{appointment?.patientName || 'You'}</span>
                  {isMuted && <Badge variant="outline" className="text-xs">Muted</Badge>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Call Controls */}
      <div className="bg-gray-800 p-6 relative z-50">
        <div className="flex items-center justify-center space-x-4">
          {/* Mute/Unmute */}
          <Button
            variant={isMuted ? "destructive" : "secondary"}
            size="lg"
            className="w-14 h-14 rounded-full cursor-pointer"
            onClick={handleMuteToggle}
            type="button"
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </Button>

          {/* Video On/Off */}
          <Button
            variant={!isVideoOn ? "destructive" : "secondary"}
            size="lg"
            className="w-14 h-14 rounded-full cursor-pointer"
            onClick={handleVideoToggle}
            type="button"
          >
            {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>

          {/* Screen Share (Zoom only) */}
          {platform === 'zoom' && (
            <Button
              variant={isScreenSharing ? "default" : "secondary"}
              size="lg"
              className="w-14 h-14 rounded-full cursor-pointer"
              onClick={handleScreenShare}
              type="button"
            >
              <Monitor className="w-6 h-6" />
            </Button>
          )}

          {/* Chat */}
          <Button
            variant={isChatOpen ? "default" : "secondary"}
            size="lg"
            className="w-14 h-14 rounded-full cursor-pointer relative"
            onClick={handleOpenChat}
            type="button"
          >
            <MessageCircle className="w-6 h-6" />
            {chatMessages.length > 0 && !isChatOpen && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {chatMessages.length}
              </span>
            )}
          </Button>

          {/* Settings */}
          <Button
            variant="secondary"
            size="lg"
            className="w-14 h-14 rounded-full cursor-pointer"
            onClick={handleSettings}
            type="button"
          >
            <Settings className="w-6 h-6" />
          </Button>

          {/* End Call */}
          <Button
            variant="destructive"
            size="lg"
            className="w-14 h-14 rounded-full cursor-pointer"
            onClick={onEndCall}
            type="button"
          >
            <PhoneOff className="w-6 h-6" />
          </Button>
        </div>

        {/* Platform-specific additional controls */}
        <div className="flex justify-center mt-4 space-x-2">
          {platform === 'whatsapp' && (
            <>
              <Badge className={currentStyle.secondary}>
                End-to-end encrypted
              </Badge>
            </>
          )}
          {platform === 'zoom' && (
            <>
              <Badge className={currentStyle.secondary}>
                Recording: Off
              </Badge>
              <Badge className={currentStyle.secondary}>
                Waiting room: Disabled
              </Badge>
            </>
          )}
        </div>
      </div>


    </div>
  );
}