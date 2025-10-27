import { useState } from 'react';
import { User, Post } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  Search, 
  Menu, 
  Bell, 
  UserCircle, 
  LogOut, 
  Briefcase,
  MapPin,
  Phone,
  Building,
  Award
} from 'lucide-react';
import ProfileView from './ProfileView';
import CreatePost from './CreatePost';
import PostCard from './PostCard';
import UserCard from './UserCard';
import appLogo from 'figma:asset/353a20e298e775e34965bec35a639e2288ac2f44.png';
import alumniBadge from 'figma:asset/fd094bfca91573d8464b29f697bba3d53ba1a1ff.png';

interface HomePageProps {
  currentUser: User;
  users: User[];
  posts: Post[];
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
  onCreatePost: (post: Omit<Post, 'id' | 'timestamp'>) => void;
}

export default function HomePage({ 
  currentUser, 
  users, 
  posts, 
  onLogout, 
  onUpdateUser,
  onCreatePost 
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedView, setSelectedView] = useState<'posts' | 'people'>('posts');

  // Filter users from same institution
  const institutionUsers = users.filter(
    u => u.institutionName === currentUser.institutionName
  );

  // Filter posts - only show to job seekers or posts from same institution
  const visiblePosts = posts.filter(post => {
    const postUser = users.find(u => u.id === post.userId);
    return postUser?.institutionName === currentUser.institutionName;
  });

  // Notifications (new posts from job holders)
  const notifications = visiblePosts.slice(0, 5);

  // Search functionality
  const filteredUsers = institutionUsers.filter(user =>
    user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Gmail-like Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="flex items-center gap-4 px-4 py-3">
          <img src={appLogo} alt="The Alumni" className="h-16" />
          <div className="flex-1 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <Input
                placeholder="Search people..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Sheet open={showNotifications} onOpenChange={setShowNotifications}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="size-5" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full size-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Notifications</SheetTitle>
                  <SheetDescription>
                    Recent job opportunities from alumni
                  </SheetDescription>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-100px)] mt-4">
                  <div className="space-y-4">
                    {notifications.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">No notifications</p>
                    ) : (
                      notifications.map(post => (
                        <div key={post.id} className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm">
                            <span>{post.userName}</span> posted a new job opportunity
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {post.timestamp.toLocaleString()}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>

            <Dialog open={showProfile} onOpenChange={setShowProfile}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-blue-600 text-white">
                      {getInitials(currentUser.firstName, currentUser.lastName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Profile</DialogTitle>
                  <DialogDescription>
                    View and update your profile information
                  </DialogDescription>
                </DialogHeader>
                <ProfileView user={currentUser} onUpdateUser={onUpdateUser} onClose={() => setShowProfile(false)} />
              </DialogContent>
            </Dialog>

            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1 px-4">
          <Button
            variant={selectedView === 'posts' ? 'default' : 'ghost'}
            onClick={() => setSelectedView('posts')}
            className="rounded-b-none"
          >
            Job Posts
          </Button>
          <Button
            variant={selectedView === 'people' ? 'default' : 'ghost'}
            onClick={() => setSelectedView('people')}
            className="rounded-b-none"
          >
            People ({institutionUsers.length})
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4">
        {/* User Info Banner */}
        <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback className="bg-blue-600 text-white">
                {getInitials(currentUser.firstName, currentUser.lastName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <span>{currentUser.firstName} {currentUser.lastName}</span>
                {currentUser.userType === 'job-holder' && (
                  <img src={alumniBadge} alt="Alumni" className="size-6" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">{currentUser.email}</p>
            </div>
          </div>

          {currentUser.userType === 'job-holder' && (
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Briefcase className="size-4 mr-2" />
                  Post Job Opportunity
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Job Post</DialogTitle>
                  <DialogDescription>
                    Share job opportunities with job seekers from your institution
                  </DialogDescription>
                </DialogHeader>
                <CreatePost currentUser={currentUser} onCreatePost={onCreatePost} />
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Content Area */}
        {selectedView === 'posts' ? (
          <div className="space-y-4">
            {visiblePosts.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center">
                <Briefcase className="size-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No job posts yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Alumni members can post job opportunities here
                </p>
              </div>
            ) : (
              visiblePosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(searchQuery ? filteredUsers : institutionUsers).map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}