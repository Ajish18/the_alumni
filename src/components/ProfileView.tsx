import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Award, Building, Briefcase, MapPin, Phone, Mail } from 'lucide-react';
import alumniBadge from 'figma:asset/fd094bfca91573d8464b29f697bba3d53ba1a1ff.png';

interface ProfileViewProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onClose: () => void;
}

export default function ProfileView({ user, onUpdateUser, onClose }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>(user);

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
    onClose();
  };

  if (!isEditing) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col items-center">
          <Avatar className="size-24 mb-4">
            <AvatarFallback className="bg-blue-600 text-white text-2xl">
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <h2>{user.firstName} {user.lastName}</h2>
              {user.userType === 'job-holder' && (
                <img src={alumniBadge} alt="Alumni" className="size-6" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Phone className="size-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Mobile Number</p>
              <p>{user.mobileNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building className="size-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Institution</p>
              <p>{user.institutionName}</p>
              <p className="text-sm text-muted-foreground">Code: {user.institutionCode}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p>{user.state}, {user.country}</p>
            </div>
          </div>

          {user.userType === 'job-holder' && user.companyName && (
            <div className="flex items-start gap-3">
              <Briefcase className="size-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Current Position</p>
                <p>{user.role}</p>
                <p className="text-sm text-muted-foreground">{user.companyName}</p>
              </div>
            </div>
          )}

          {user.userType === 'job-seeker' && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm">Looking for opportunities</p>
              <p className="text-xs text-muted-foreground mt-1">
                Got a job? Update your profile to become an alumni member!
              </p>
            </div>
          )}
        </div>

        <Button onClick={() => setIsEditing(true)} className="w-full">
          Edit Profile
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="editFirstName">First Name</Label>
          <Input
            id="editFirstName"
            value={editedUser.firstName}
            onChange={(e) => setEditedUser({ ...editedUser, firstName: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="editLastName">Last Name</Label>
          <Input
            id="editLastName"
            value={editedUser.lastName}
            onChange={(e) => setEditedUser({ ...editedUser, lastName: e.target.value })}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="editMobile">Mobile Number</Label>
        <Input
          id="editMobile"
          value={editedUser.mobileNumber}
          onChange={(e) => setEditedUser({ ...editedUser, mobileNumber: e.target.value })}
        />
      </div>

      <div>
        <Label>User Type</Label>
        <RadioGroup 
          value={editedUser.userType} 
          onValueChange={(value) => setEditedUser({ 
            ...editedUser, 
            userType: value as 'job-seeker' | 'job-holder' 
          })}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="job-seeker" id="edit-job-seeker" />
            <Label htmlFor="edit-job-seeker">Job Seeker</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="job-holder" id="edit-job-holder" />
            <Label htmlFor="edit-job-holder">Job Holder</Label>
          </div>
        </RadioGroup>
      </div>

      {editedUser.userType === 'job-holder' && (
        <>
          <div>
            <Label htmlFor="editCompany">Company Name</Label>
            <Input
              id="editCompany"
              value={editedUser.companyName || ''}
              onChange={(e) => setEditedUser({ ...editedUser, companyName: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="editRole">Role</Label>
            <Input
              id="editRole"
              value={editedUser.role || ''}
              onChange={(e) => setEditedUser({ ...editedUser, role: e.target.value })}
            />
          </div>
        </>
      )}

      <div className="flex gap-2">
        <Button onClick={handleSave} className="flex-1">
          Save Changes
        </Button>
        <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1">
          Cancel
        </Button>
      </div>
    </div>
  );
}