import { config } from 'dotenv';
config();

import '@/ai/flows/generate-initial-training-data.ts';
import '@/ai/flows/analyze-skill-gaps.ts';
import '@/ai/flows/generate-personalized-roadmap.ts';