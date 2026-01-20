import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award, Users, BookOpen, Handshake } from 'lucide-react';

const resources = [
  {
    category: 'Mentorship Programs',
    icon: Handshake,
    items: [
      { title: 'Rewriting the Code', description: 'A community for college and early career women in tech, providing mentorship and opportunities.', link: 'https://rewritingthecode.org/' },
      { title: 'MentorNet', description: 'Connects STEM students with mentors from industry and academia.', link: 'https://mentornet.org/' },
    ],
  },
  {
    category: 'Grants & Scholarships',
    icon: Award,
    items: [
      { title: 'Society of Women Engineers (SWE) Scholarships', description: 'Offers a wide range of scholarships for women pursuing engineering degrees.', link: 'https://swe.org/scholarships/' },
      { title: 'AAUW Fellowships and Grants', description: 'Provides funding for women in graduate studies and for community action projects.', link: 'https://www.aauw.org/resources/programs/fellowships-grants/' },
    ],
  },
  {
    category: 'Communities',
    icon: Users,
    items: [
      { title: 'Elpha', description: 'A professional network dedicated to helping women succeed at work.', link: 'https://elpha.com/' },
      { title: 'Women Who Code', description: 'An international non-profit dedicated to inspiring women to excel in technology careers.', link: 'https://www.womenwhocode.com/' },
    ],
  },
  {
    category: 'Learning Resources',
    icon: BookOpen,
    items: [
      { title: 'freeCodeCamp', description: 'Learn to code for free. Build projects. Earn certifications.', link: 'https://www.freecodecamp.org/' },
      { title: 'Coursera for Women', description: 'Initiatives and courses aimed at empowering women through education.', link: 'https://www.coursera.org/collections/women-in-tech' },
    ]
  }
];


export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Resource Library</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A curated list of resources to support your journey in STEM.
        </p>
      </div>

      <div className="space-y-12">
        {resources.map((category) => (
          <div key={category.category}>
            <div className="flex items-center gap-3 mb-6">
                <category.icon className="h-8 w-8 text-primary" />
                <h2 className="font-headline text-2xl font-semibold">{category.category}</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <Card key={item.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                      <a href={item.link} target="_blank" rel="noopener noreferrer">
                        Visit Site <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
