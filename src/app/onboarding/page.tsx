import UserProfileForm from '@/components/onboarding/UserProfileForm';
import Logo from '@/components/common/Logo';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
        <div className="absolute top-4 left-4">
            <Logo />
        </div>
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
            Let's build your profile
          </h1>
          <p className="text-muted-foreground mt-2">
            This will help us tailor career suggestions specifically for you.
          </p>
        </div>
        <UserProfileForm />
      </div>
    </div>
  );
}
