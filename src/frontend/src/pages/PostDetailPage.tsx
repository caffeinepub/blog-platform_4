import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetPost } from '../hooks/useQueries';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar, User, ArrowLeft, Edit, Trash2, Loader2 } from 'lucide-react';
import DeletePostDialog from '../components/DeletePostDialog';
import { useState } from 'react';

export default function PostDetailPage() {
  const { id } = useParams({ from: '/post/$id' });
  const navigate = useNavigate();
  const postId = BigInt(id);
  const { data: post, isLoading, error } = useGetPost(postId);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((paragraph, index) => (
      <p key={index} className="mb-4 last:mb-0">
        {paragraph}
      </p>
    ));
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto text-center py-20">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Post Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The post you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate({ to: '/' })} variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <article className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="mb-8 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Posts
        </Button>

        {/* Article Header */}
        <header className="mb-12 pb-8 border-b border-border">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <span className="text-lg">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span className="text-lg">{formatDate(post.timestamp)}</span>
            </div>
          </div>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={() => navigate({ to: '/post/$id/edit', params: { id } })}
              variant="outline"
              className="gap-2"
            >
              <Edit className="h-4 w-4" />
              Edit
            </Button>
            <Button
              onClick={() => setShowDeleteDialog(true)}
              variant="destructive"
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-foreground/90 leading-relaxed text-lg whitespace-pre-wrap">
            {formatContent(post.content)}
          </div>
        </div>
      </article>

      <DeletePostDialog
        postId={postId}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
      />
    </div>
  );
}
