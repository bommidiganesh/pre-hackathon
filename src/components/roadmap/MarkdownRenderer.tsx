'use client';

import { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type MarkdownRendererProps = {
  content: string;
  career: string;
};

type CheckedItems = {
  [key: string]: boolean;
};

export default function MarkdownRenderer({ content, career }: MarkdownRendererProps) {
  const storageKey = `stemforward_progress_${career}`;
  const [checkedItems, setCheckedItems] = useState<CheckedItems>({});
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedProgress = localStorage.getItem(storageKey);
      if (storedProgress) {
        setCheckedItems(JSON.parse(storedProgress));
      }
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    }
  }, [storageKey]);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(checkedItems));
      } catch (e) {
        console.error('Failed to save progress to localStorage', e);
      }
    }
  }, [checkedItems, storageKey, isMounted]);

  const handleCheckboxChange = (id: string, checked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [id]: checked }));
  };

  const sections = content.split(/\n(?=## |### )/).filter(Boolean);
  
  const allTasks = sections.flatMap(section => {
      const lines = section.split('\n');
      return lines.filter(line => line.trim().startsWith('* '));
  });

  const totalTasks = allTasks.length;
  const completedTasks = Object.values(checkedItems).filter(Boolean).length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  if (!isMounted) return null; // Avoid hydration mismatch

  const parseLine = (line: string, index: number) => {
    const isTask = line.trim().startsWith('* ');
    if (isTask) {
        const taskId = `task-${index}`;
        const cleanLine = line.replace(/^\* /, '').trim();
        
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        let lastIndex = 0;
        const parts = [];
        let match;

        while ((match = linkRegex.exec(cleanLine)) !== null) {
            if (match.index > lastIndex) {
                parts.push(cleanLine.substring(lastIndex, match.index));
            }
            const [fullMatch, text, url] = match;
            parts.push(
                <Button variant="link" asChild className="p-0 h-auto font-normal text-base text-primary inline-block">
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        {text} <ExternalLink className="inline h-4 w-4 ml-1" />
                    </a>
                </Button>
            );
            lastIndex = match.index + fullMatch.length;
        }

        if (lastIndex < cleanLine.length) {
            parts.push(cleanLine.substring(lastIndex));
        }

        return (
            <div key={taskId} className="flex items-start space-x-3 my-2 py-2 border-b last:border-b-0">
                <Checkbox
                    id={taskId}
                    checked={!!checkedItems[taskId]}
                    onCheckedChange={(checked) => handleCheckboxChange(taskId, !!checked)}
                    className="mt-1"
                />
                <label htmlFor={taskId} className="flex-1 text-base text-foreground/90 has-[:checked]:line-through has-[:checked]:text-muted-foreground">
                    {parts}
                </label>
            </div>
        );
    }

    if (line.trim().startsWith('###')) {
        return <h4 key={index} className="font-headline text-lg font-semibold mt-4 mb-2">{line.replace(/### /, '')}</h4>;
    }

    if (line.trim()) {
        return <p key={index} className="text-muted-foreground">{line}</p>;
    }
    
    return null;
  };


  return (
    <div className="space-y-4">
        <div>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">Overall Progress</span>
                <span className="text-sm font-bold text-primary">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} />
        </div>
        <Accordion type="multiple" defaultValue={['section-0']} className="w-full">
            {sections.map((section, sectionIndex) => {
                const lines = section.split('\n');
                const title = lines[0].replace(/## /, '');
                const contentLines = lines.slice(1);
                
                return (
                    <AccordionItem value={`section-${sectionIndex}`} key={sectionIndex}>
                        <AccordionTrigger className="text-xl font-headline hover:no-underline">
                            {title}
                        </AccordionTrigger>
                        <AccordionContent>
                           {contentLines.map((line, lineIndex) => parseLine(line, (sectionIndex * 100) + lineIndex))}
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
        </Accordion>
    </div>
  );
}
