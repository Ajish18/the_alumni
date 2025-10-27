import { useState } from 'react';
import { User, Post } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Link, Image } from 'lucide-react';

interface CreatePostProps {
  currentUser: User;
  onCreatePost: (post: Omit<Post, 'id' | 'timestamp'>) => void;
}

export default function CreatePost({ currentUser, onCreatePost }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [link, setLink] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      alert('Please enter post content');
      return;
    }

    const post: Omit<Post, 'id' | 'timestamp'> = {
      userId: currentUser.id,
      userName: `${currentUser.firstName} ${currentUser.lastName}`,
      userEmail: currentUser.email,
      companyName: currentUser.companyName || '',
      role: currentUser.role || '',
      content: content.trim(),
    };

    if (link.trim()) {
      post.link = link.trim();
    }

    if (image.trim()) {
      post.image = image.trim();
    }

    onCreatePost(post);
    
    // Reset form
    setContent('');
    setLink('');
    setImage('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="content">Job Description</Label>
        <Textarea
          id="content"
          placeholder="Describe the job opportunity, requirements, and how to apply..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          required
        />
      </div>

      <div>
        <Label htmlFor="link">Application Link (Optional)</Label>
        <div className="relative">
          <Link className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            id="link"
            type="url"
            placeholder="https://careers.company.com/job-id"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="image">Image URL (Optional)</Label>
        <div className="relative">
          <Image className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            id="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {image && (
        <div className="border rounded-lg p-2">
          <img src={image} alt="Preview" className="w-full h-48 object-cover rounded" />
        </div>
      )}

      <Button type="submit" className="w-full">
        Post Job Opportunity
      </Button>
    </form>
  );
}
