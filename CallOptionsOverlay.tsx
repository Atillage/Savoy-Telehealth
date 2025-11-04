import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Video, MessageCircle, X } from 'lucide-react';

interface CallOptionsOverlayProps {
  onSelectPlatform: (platform: 'zoom' | 'whatsapp') => void;
  onCancel: () => void;
}

export function CallOptionsOverlay({ onSelectPlatform, onCancel }: CallOptionsOverlayProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4 shadow-2xl">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Choose Call Platform</CardTitle>
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-600">Select your preferred video calling platform</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => onSelectPlatform('zoom')}
            className="w-full h-16 justify-start space-x-4 bg-blue-600 hover:bg-blue-700 text-white"
          >
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-medium">Join via Zoom</div>
              <div className="text-sm opacity-90">Professional video conferencing</div>
            </div>
          </Button>

          <Button
            onClick={() => onSelectPlatform('whatsapp')}
            className="w-full h-16 justify-start space-x-4 bg-green-600 hover:bg-green-700 text-white"
          >
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-medium">Join via WhatsApp</div>
              <div className="text-sm opacity-90">End-to-end encrypted video call</div>
            </div>
          </Button>

          <Button
            variant="outline"
            onClick={onCancel}
            className="w-full"
          >
            Cancel
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}