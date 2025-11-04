import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Plus, X, AlertTriangle } from 'lucide-react';

export interface Allergy {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  reaction: string;
  notes?: string;
}

interface AllergyModalProps {
  isOpen: boolean;
  onClose: () => void;
  allergies: Allergy[];
  onSave: (allergies: Allergy[]) => void;
  patientName: string;
}

export function AllergyModal({
  isOpen,
  onClose,
  allergies,
  onSave,
  patientName,
}: AllergyModalProps) {
  const [editedAllergies, setEditedAllergies] = useState<Allergy[]>(allergies);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAllergy, setNewAllergy] = useState<Omit<Allergy, 'id'>>({
    name: '',
    severity: 'mild',
    reaction: '',
    notes: '',
  });

  const handleAddAllergy = () => {
    if (!newAllergy.name || !newAllergy.reaction) {
      return;
    }

    const allergy: Allergy = {
      ...newAllergy,
      id: Date.now().toString(),
    };

    setEditedAllergies([...editedAllergies, allergy]);
    setNewAllergy({
      name: '',
      severity: 'mild',
      reaction: '',
      notes: '',
    });
    setIsAddingNew(false);
  };

  const handleRemoveAllergy = (id: string) => {
    setEditedAllergies(editedAllergies.filter(a => a.id !== id));
  };

  const handleSave = () => {
    onSave(editedAllergies);
    onClose();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'moderate':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'mild':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span>Allergy Information - {patientName}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Existing Allergies List */}
          {editedAllergies.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-medium text-sm text-gray-700">Documented Allergies</h3>
              {editedAllergies.map((allergy) => (
                <div
                  key={allergy.id}
                  className="border rounded-lg p-4 bg-gray-50 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{allergy.name}</p>
                        <Badge
                          variant="outline"
                          className={`capitalize ${getSeverityColor(allergy.severity)}`}
                        >
                          {allergy.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">Reaction:</span> {allergy.reaction}
                      </p>
                      {allergy.notes && (
                        <p className="text-sm text-gray-600 mt-1">
                          <span className="font-medium">Notes:</span> {allergy.notes}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveAllergy(allergy.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Allergies Message */}
          {editedAllergies.length === 0 && !isAddingNew && (
            <div className="text-center py-6 text-gray-500">
              <p>No allergies documented</p>
              <p className="text-sm mt-1">Click "Add Allergy" to document a new allergy</p>
            </div>
          )}

          {/* Add New Allergy Form */}
          {isAddingNew && (
            <div className="border rounded-lg p-4 bg-blue-50 border-blue-200 space-y-4">
              <h3 className="font-medium text-sm text-gray-700">Add New Allergy</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Allergen Name *</Label>
                  <Input
                    placeholder="e.g., Penicillin, Peanuts, Latex"
                    value={newAllergy.name}
                    onChange={(e) => setNewAllergy({ ...newAllergy, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Severity *</Label>
                  <Select
                    value={newAllergy.severity}
                    onValueChange={(value: 'mild' | 'moderate' | 'severe') =>
                      setNewAllergy({ ...newAllergy, severity: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mild">Mild</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="severe">Severe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Reaction *</Label>
                  <Input
                    placeholder="e.g., Rash, Hives"
                    value={newAllergy.reaction}
                    onChange={(e) => setNewAllergy({ ...newAllergy, reaction: e.target.value })}
                  />
                </div>

                <div className="col-span-2">
                  <Label>Additional Notes</Label>
                  <Textarea
                    placeholder="Any additional information about the allergy..."
                    value={newAllergy.notes}
                    onChange={(e) => setNewAllergy({ ...newAllergy, notes: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={handleAddAllergy}
                  disabled={!newAllergy.name || !newAllergy.reaction}
                  size="sm"
                >
                  Add
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddingNew(false);
                    setNewAllergy({
                      name: '',
                      severity: 'mild',
                      reaction: '',
                      notes: '',
                    });
                  }}
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Add Allergy Button */}
          {!isAddingNew && (
            <Button
              variant="outline"
              onClick={() => setIsAddingNew(true)}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Allergy
            </Button>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
