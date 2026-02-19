import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { PenSquare, BookOpen } from 'lucide-react';
import { Button } from './ui/button';

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-6">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <BookOpen className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <h1 className="text-3xl font-serif font-bold text-foreground tracking-tight">
                The Chronicle
              </h1>
            </Link>
            <Button
              onClick={() => navigate({ to: '/create' })}
              className="gap-2"
              size="lg"
            >
              <PenSquare className="h-4 w-4" />
              Write
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} The Chronicle. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Built with <span className="text-destructive">♥</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'blog-platform'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
