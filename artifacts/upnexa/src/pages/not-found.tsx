import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-ink-50 pt-24 dark:bg-[#12102f]">
      <Card className="mx-4 w-full max-w-md border-ink-200 bg-white shadow-soft dark:border-white/10 dark:bg-white/[0.03]">
        <CardContent className="pt-6">
          <div className="mb-4 flex gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-ink-900 dark:text-white">404 Page Not Found</h1>
          </div>
          <p className="mt-4 text-sm text-ink-500 dark:text-ink-300">
            Did you forget to add the page to the router?
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-100 dark:border-white/20 dark:text-ink-200 dark:hover:bg-white/5"
          >
            Home
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
