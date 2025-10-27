import { Post } from '../App';
import { Card, CardContent, CardHeader } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import alumniBadge from 'figma:asset/fd094bfca91573d8464b29f697bba3d53ba1a1ff.png';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const getInitials = (name: string) => {
    const names = name.split(' ');
    return names.length >= 2 
      ? `${names[0][0]}${names[1][0]}`.toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <Avatar>
              <AvatarFallback className="bg-blue-600 text-white">
                {getInitials(post.userName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <span>{post.userName}</span>
                <img src={alumniBadge} alt="Alumni" className="size-5" />
              </div>
              <p className="text-sm text-muted-foreground">{post.role} at {post.companyName}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Calendar className="size-3" />
                {formatDate(post.timestamp)}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="whitespace-pre-wrap">{post.content}</div>

        {post.image && (
          <div className="rounded-lg overflow-hidden border">
            <img src={post.image} alt="Post image" className="w-full h-64 object-cover" />
          </div>
        )}

        {post.link && (
          <Button asChild className="w-full">
            <a href={post.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4 mr-2" />
              Apply Now
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}