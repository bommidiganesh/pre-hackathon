'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { getCareerRequirements, analyzeSkillGaps, generatePersonalizedRoadmap } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, ServerCrash, Lightbulb } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';
import { Badge } from '@/components/ui/badge';

type RoadmapProps = {
  career: string;
  careerName: string;
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Roadmap({ career, careerName }: RoadmapProps) {
  const { user } = useUser();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [skillGaps, setSkillGaps] = useState<string>('');
  const [learningRoadmap, setLearningRoadmap] = useState<string>('');

  useEffect(() => {
    if (user && user.skills.length > 0) {
      const fetchRoadmap = async () => {
        setStatus('loading');
        setError(null);
        try {
          const requirements = await getCareerRequirements(careerName);
          
          const gapsResult = await analyzeSkillGaps({
            userSkills: user.skills.join(', '),
            careerPathRequirements: requirements,
          });
          setSkillGaps(gapsResult.skillGaps);
          
          const skillGapsArray = gapsResult.skillGaps.split(',').map(s => s.trim()).filter(Boolean);

          const roadmapResult = await generatePersonalizedRoadmap({
            userSkills: user.skills,
            careerPath: careerName,
            skillGaps: skillGapsArray,
          });
          setLearningRoadmap(roadmapResult.learningRoadmap);

          setStatus('success');
        } catch (e) {
          console.error(e);
          setError(e instanceof Error ? e.message : "An unknown error occurred.");
          setStatus('error');
        }
      };
      fetchRoadmap();
    }
  }, [user, career, careerName]);

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border rounded-lg">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <h2 className="font-headline text-2xl font-semibold">Generating Your Roadmap...</h2>
        <p className="text-muted-foreground mt-2">Our AI is crafting your personalized plan. This may take a moment.</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <Alert variant="destructive">
        <ServerCrash className="h-4 w-4" />
        <AlertTitle>Roadmap Generation Failed</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (status === 'success') {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
                <Lightbulb className="text-primary"/>
                Skill Gap Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
             <p className="mb-4 text-muted-foreground">Here are the key areas to focus on to transition into a {careerName} role:</p>
             <div className="flex flex-wrap gap-2">
                {skillGaps.split(',').map(skill => skill.trim()).filter(Boolean).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-base px-3 py-1">{skill}</Badge>
                ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Your Personalized Learning Roadmap</CardTitle>
            </CardHeader>
            <CardContent>
                <MarkdownRenderer content={learningRoadmap} career={career} />
            </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
