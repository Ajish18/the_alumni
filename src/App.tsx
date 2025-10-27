import { useState, useEffect } from 'react';
import LoginSignup from './components/LoginSignup';
import HomePage from './components/HomePage';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  institutionName: string;
  country: string;
  state: string;
  institutionCode: string;
  userType: 'job-seeker' | 'job-holder';
  companyName?: string;
  role?: string;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  companyName: string;
  role: string;
  content: string;
  link?: string;
  image?: string;
  timestamp: Date;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedUsers = localStorage.getItem('users');
    const savedPosts = localStorage.getItem('posts');

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts).map((post: any) => ({
        ...post,
        timestamp: new Date(post.timestamp)
      })));
    }
  }, []);

  const handleLogin = (email: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
  };

  const handleSignup = (userData: Omit<User, 'id' | 'email'>) => {
    const email = `${userData.firstName.toLowerCase()}.${userData.lastName.toLowerCase()}@alumni.in`;
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      email,
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setCurrentUser(newUser);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleUpdateUser = (updatedUser: User) => {
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const handleCreatePost = (post: Omit<Post, 'id' | 'timestamp'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      timestamp: new Date(),
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  if (!currentUser) {
    return <LoginSignup onLogin={handleLogin} onSignup={handleSignup} existingUsers={users} />;
  }

  return (
    <HomePage
      currentUser={currentUser}
      users={users}
      posts={posts}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      onCreatePost={handleCreatePost}
    />
  );
}

export default App;
