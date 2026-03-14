'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth, useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, addDoc, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { COLLEGE_OPTIONS, PURPOSE_OPTIONS, COURSES_OPTIONS } from '@/lib/data';
import { useState, useMemo, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { signOut } from 'firebase/auth';

const formSchema = z.object({
  purposeOfVisit: z.string().min(1, 'Purpose is required.'),
  college: z.string().min(1, 'College is required.'),
  course: z.string().min(1, 'Course is required.'),
});

interface CheckInFormProps {
  onSuccess: () => void;
}

export default function CheckInForm({ onSuccess }: CheckInFormProps) {
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const logo = PlaceHolderImages.find((img) => img.id === 'neu-logo');

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<{ fullName: string, college: string }>(userDocRef);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      purposeOfVisit: 'Study',
      college: '',
      course: '',
    },
  });

  useEffect(() => {
    if (userProfile) {
      form.reset({
        purposeOfVisit: 'Study',
        college: userProfile.college || '',
        course: '',
      });
    }
  }, [userProfile, form]);

  const selectedCollege = form.watch('college');

  const availableCourses = useMemo(() => {
    if (!selectedCollege) return [];
    return COURSES_OPTIONS[selectedCollege as keyof typeof COURSES_OPTIONS] || [];
  }, [selectedCollege]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user || !firestore || !userProfile) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'User data is not available. Please try again.',
      });
      return;
    }

    setIsSubmitting(true);

    const visitData = {
      userId: user.uid,
      email: user.email,
      fullName: userProfile.fullName,
      purposeOfVisit: values.purposeOfVisit,
      college: values.college,
      course: values.course,
      timestamp: serverTimestamp(),
      status: 'Inside',
    };

    try {
      await addDoc(collection(firestore, 'visits'), visitData);

      toast({
        title: 'Success!',
        description: 'Your visit has been recorded.',
      });
      onSuccess();
    } catch (error) {
      const errorDataForLogging = {
        userId: user.uid,
        email: user.email,
        ...values,
      };

      const contextualError = new FirestorePermissionError({
        path: 'visits',
        operation: 'create',
        requestResourceData: errorDataForLogging,
      });
      errorEmitter.emit('permission-error', contextualError);

      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'Could not record your visit. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out: ', error);
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'An error occurred during logout. Please try again.',
      });
    }
  };

  return (
    <Card className="w-full animate-fade-in">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          {logo && (
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              width={80}
              height={80}
              data-ai-hint={logo.imageHint}
            />
          )}
          <div className="space-y-1">
            <p className="font-medium text-lg">Hello, {userProfile?.fullName || user?.displayName || 'User'}</p>
            <h2 className="text-xl font-semibold text-foreground/80">Library Check-in</h2>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <FormField
              control={form.control}
              name="college"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>College</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      form.setValue('course', '');
                    }}
                    value={field.value}
                    disabled={isProfileLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select College" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {COLLEGE_OPTIONS.map((college) => (
                        <SelectItem key={college} value={college}>
                          {college}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="course"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={!selectedCollege || availableCourses.length === 0 || isProfileLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Course" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                       {availableCourses.length > 0 ? (
                        availableCourses.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="none" disabled>No courses available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="purposeOfVisit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Purpose</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isProfileLoading}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a purpose" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {PURPOSE_OPTIONS.map((purpose) => (
                        <SelectItem key={purpose} value={purpose}>
                          {purpose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center justify-center space-x-4 pt-4">
              <Button type="submit" className="flex-grow" disabled={isSubmitting || isProfileLoading}>
                {isSubmitting || isProfileLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isSubmitting ? 'Submitting...' : 'Loading...'}
                  </>
                ) : (
                  'Submit Visit'
                )}
              </Button>
              <Button
                variant="destructive"
                className="flex-grow"
                onClick={handleLogout}
                type="button"
              >
                Logout
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
