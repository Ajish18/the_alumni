import { User } from '../App';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Award, Building, Briefcase, MapPin, Mail } from 'lucide-react';
import alumniBadge from 'figma:asset/fd094bfca91573d8464b29f697bba3d53ba1a1ff.png';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center">
          <Avatar className="size-16 mb-3">
            <AvatarFallback className="bg-blue-600 text-white">
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          
          <div className="mb-2">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span>{user.firstName} {user.lastName}</span>
              {user.userType === 'job-holder' && (
                <img src={alumniBadge} alt="Alumni" className="size-5" />
              )}
            </div>
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Mail className="size-3" />
              {user.email}
            </p>
          </div>

          <div className="w-full space-y-2 mt-3">
            {user.userType === 'job-holder' && user.companyName && (
              <div className="bg-blue-50 p-2 rounded text-sm">
                <p className="flex items-center justify-center gap-1 text-muted-foreground">
                  <Briefcase className="size-3" />
                  {user.role}
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Building className="size-3" />
                  {user.companyName}
                </p>
              </div>
            )}

            {user.userType === 'job-seeker' && (
              <div className="bg-orange-50 p-2 rounded text-sm">
                <p className="text-orange-700">Looking for opportunities</p>
              </div>
            )}

            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
              <MapPin className="size-3" />
              {user.state}, {user.country}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}