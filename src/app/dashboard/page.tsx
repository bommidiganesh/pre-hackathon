'use client';

import { useUser } from '@/contexts/UserContext';
import CareerPathCard from '@/components/dashboard/CareerPathCard';
import { CAREER_PATHS } from '@/lib/constants';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
        <div>
            <Skeleton className="h-8 w-1/2 mb-4" />
            <Skeleton className="h-6 w-3/4 mb-8" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </div>
        </div>
    )
  }

  if (!user) {
    return (
        <div className="text-center">
            <h1 className="font-headline text-3xl font-bold">Welcome to StemForward</h1>
            <p className="mt-4 text-muted-foreground">
                Please create a profile to get personalized career recommendations.
            </p>
            <Button asChild className="mt-6">
                <Link href="/onboarding">Create Profile</Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
      <h1 className="font-headline text-3xl md:text-4xl font-bold">
        Welcome, {user.fullName.split(' ')[0]}!
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Based on your profile, here are some potential career paths for you.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CAREER_PATHS.map((path) => (
          <CareerPathCard key={path.id} {...path} />
        ))}
      </div>
    </div>
  );
}
