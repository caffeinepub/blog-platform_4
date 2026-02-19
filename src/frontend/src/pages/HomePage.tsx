import { useGetAllPosts } from '../hooks/useQueries';
import PostCard from '../components/PostCard';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const { data: posts, isLoading, error } = useGetAllPosts();

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Hero Header Image */}
      <div className="mb-16 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="/assets/generated/blog-header.dim_1200x400.png"
          alt="The Chronicle"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Welcome Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
          Stories Worth Reading
        </h2>
        <p className="text-xl text-muted-foreground leading-relaxed">
          A curated collection of thoughts, ideas, and narratives from writers around the world.
        </p>
      </div>

      {/* Posts Grid */}
      {isLoading && (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <div className="max-w-2xl mx-auto text-center py-20">
          <p className="text-destructive text-lg">Failed to load posts. Please try again later.</p>
        </div>
      )}

      {posts && posts.length === 0 && (
        <div className="max-w-2xl mx-auto text-center py-20">
          <p className="text-muted-foreground text-lg">
            No posts yet. Be the first to share your story!
          </p>
        </div>
      )}

      {posts && posts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {posts.map((post) => (
            <PostCard key={post.id.toString()} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
