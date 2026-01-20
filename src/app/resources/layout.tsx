import AppLayout from '@/components/AppLayout';

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
