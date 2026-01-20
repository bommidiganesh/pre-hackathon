import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight, BarChart, Code, FlaskConical, Target } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CareerPathCardProps = {
  id: string;
  title: string;
  description: string;
  iconId: string;
};

const iconMap: { [key: string]: React.ElementType } = {
    'data-scientist': BarChart,
    'software-engineer': Code,
    'research-scientist': FlaskConical,
    'product-manager': Target,
};

export default function CareerPathCard({ id, title, description, iconId }: CareerPathCardProps) {
    const careerImage = PlaceHolderImages.find((img) => img.id === iconId);
    const Icon = iconMap[iconId] || Code;

    return (
        <Link href={`/dashboard/roadmap/${id}`} className="group block">
            <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                    {careerImage && (
                        <div className="relative h-40 w-full mb-4 overflow-hidden rounded-md">
                            <Image 
                                src={careerImage.imageUrl} 
                                alt={title} 
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={careerImage.imageHint}
                            />
                        </div>
                    )}
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary p-2 rounded-md">
                             <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="font-headline text-xl">{title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <CardDescription>{description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0 flex justify-end">
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
            </Card>
        </Link>
    );
}
