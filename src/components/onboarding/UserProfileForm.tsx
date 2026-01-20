'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { STEM_INTERESTS } from '@/lib/constants';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters.'),
  fieldOfStudy: z.string().min(2, 'Field of study is required.'),
  educationLevel: z.string().min(1, 'Please select your education level.'),
  interests: z.array(z.string()).min(1, 'Please select at least one interest.'),
  experienceYears: z.coerce.number().min(0, 'Experience cannot be negative.'),
  currentRole: z.string().optional(),
  skills: z.string().min(1, 'Please list at least one skill.'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function UserProfileForm() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { setUserProfile } = useUser();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      fieldOfStudy: '',
      educationLevel: '',
      interests: [],
      experienceYears: 0,
      currentRole: '',
      skills: '',
    },
  });

  const onSubmit = (data: ProfileFormValues) => {
    const profileData = {
      ...data,
      skills: data.skills.split(',').map((s) => s.trim()).filter(Boolean),
    };
    setUserProfile(profileData);
    router.push('/dashboard');
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  return (
    <Card className="w-full">
        <CardHeader>
            <Progress value={progress} className="mb-4" />
        </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {step === 1 && (
            <>
              <CardHeader>
                <CardTitle>Your Background</CardTitle>
                <CardDescription>
                  Tell us about your educational journey.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Ada Lovelace" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fieldOfStudy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Field of Study</FormLabel>
                      <FormControl>
                        <Input placeholder="Computer Science" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="educationLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Highest Education Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your education level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="High School">High School</SelectItem>
                          <SelectItem value="Bachelor's Degree">Bachelor's Degree</SelectItem>
                          <SelectItem value="Master's Degree">Master's Degree</SelectItem>
                          <SelectItem value="PhD">PhD</SelectItem>
                          <SelectItem value="Postdoctoral">Postdoctoral</SelectItem>
                           <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="justify-end">
                <Button type="button" onClick={nextStep}>
                  Next
                </Button>
              </CardFooter>
            </>
          )}

          {step === 2 && (
            <>
              <CardHeader>
                <CardTitle>Your Interests</CardTitle>
                <CardDescription>
                  What areas of STEM are you passionate about?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="interests"
                  render={() => (
                    <FormItem className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {STEM_INTERESTS.map((interest) => (
                        <FormField
                          key={interest}
                          control={form.control}
                          name="interests"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value.includes(interest)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          interest,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== interest
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {interest}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                       <FormMessage className="col-span-full" />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="justify-between">
                <Button type="button" variant="outline" onClick={prevStep}>
                  Back
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next
                </Button>
              </CardFooter>
            </>
          )}

          {step === 3 && (
            <>
              <CardHeader>
                <CardTitle>Experience & Skills</CardTitle>
                <CardDescription>
                  Finally, tell us about your professional background.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="experienceYears"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Years of Professional Experience</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentRole"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Role (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Junior Developer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Skills</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Python, React, Data Analysis" {...field} />
                      </FormControl>
                       <FormDescription>
                        Please list your skills, separated by commas.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="justify-between">
                <Button type="button" variant="outline" onClick={prevStep}>
                  Back
                </Button>
                <Button type="submit">Finish & See Careers</Button>
              </CardFooter>
            </>
          )}
        </form>
      </Form>
    </Card>
  );
}
