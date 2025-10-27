import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Users } from 'lucide-react';
import appLogo from 'figma:asset/353a20e298e775e34965bec35a639e2288ac2f44.png';

interface LoginSignupProps {
  onLogin: (email: string) => void;
  onSignup: (userData: Omit<User, 'id' | 'email'>) => void;
  existingUsers: User[];
}

export default function LoginSignup({ onLogin, onSignup, existingUsers }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  
  // Signup form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [institutionCode, setInstitutionCode] = useState('');
  const [userType, setUserType] = useState<'job-seeker' | 'job-holder'>('job-seeker');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = existingUsers.find(u => u.email === loginEmail);
    if (user) {
      onLogin(loginEmail);
    } else {
      alert('User not found. Please sign up.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const userData: Omit<User, 'id' | 'email'> = {
      firstName,
      lastName,
      mobileNumber,
      institutionName,
      country,
      state,
      institutionCode,
      userType,
    };

    if (userType === 'job-holder') {
      userData.companyName = companyName;
      userData.role = role;
    }

    onSignup(userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img src={appLogo} alt="The Alumni" className="h-20" />
          </div>
          <CardDescription>
            Connect with your institution's alumni network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Button
              variant={isLogin ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => setIsLogin(true)}
            >
              Login
            </Button>
            <Button
              variant={!isLogin ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </Button>
          </div>

          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email (@alumni.in)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="firstname.lastname@alumni.in"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="institution">Institution Name</Label>
                <Input
                  id="institution"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="code">Institution Code</Label>
                <Input
                  id="code"
                  value={institutionCode}
                  onChange={(e) => setInstitutionCode(e.target.value)}
                  required
                />
              </div>

              <div>
                <Label>User Type</Label>
                <RadioGroup value={userType} onValueChange={(value) => setUserType(value as 'job-seeker' | 'job-holder')}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="job-seeker" id="job-seeker" />
                    <Label htmlFor="job-seeker">Job Seeker</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="job-holder" id="job-holder" />
                    <Label htmlFor="job-holder">Job Holder</Label>
                  </div>
                </RadioGroup>
              </div>

              {userType === 'job-holder' && (
                <>
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <Input
                      id="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      required
                    />
                  </div>
                </>
              )}

              <Button type="submit" className="w-full">
                Create Account
              </Button>
              
              <p className="text-sm text-center text-muted-foreground">
                Your email will be: {firstName && lastName ? `${firstName.toLowerCase()}.${lastName.toLowerCase()}@alumni.in` : 'firstname.lastname@alumni.in'}
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}