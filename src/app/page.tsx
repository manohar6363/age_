"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  age: z.coerce
    .number({ invalid_type_error: "Please enter a valid age." })
    .int()
    .min(1, { message: "Age must be at least 1." })
    .max(120, { message: "Age must be 120 or less." }),
});

const generations = [
  { name: "Gen Alpha", start: 2013, end: Infinity },
  { name: "Gen Z", start: 1997, end: 2012 },
  { name: "Millennials", start: 1981, end: 1996 },
  { name: "Gen X", start: 1965, end: 1980 },
  { name: "Baby Boomers", start: 1946, end: 1964 },
  { name: "The Silent Generation", start: 1928, end: 1945 },
  { name: "The Lost Generation", start: -Infinity, end: 1927 },
];

function getGeneration(birthYear: number): string {
  const generation = generations.find(
    (g) => birthYear >= g.start && birthYear <= g.end
  );
  return generation ? generation.name : "an unknown generation";
}

export default function Home() {
  const [generation, setGeneration] = useState<string | null>(null);
  const [submissionCount, setSubmissionCount] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const currentYear = new Date().getFullYear();
    const birthYear = currentYear - values.age;
    const determinedGeneration = getGeneration(birthYear);
    setGeneration(determinedGeneration);
    setSubmissionCount(count => count + 1);
  }

  const { isSubmitting } = form.formState;

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
      <Card className="w-full max-w-md shadow-xl rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">
            Generation Identifier
          </CardTitle>
          <CardDescription className="pt-2">
            Enter your age to find out which generation you belong to.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Age</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., 25"
                        type="number"
                        className="text-base"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Calculating..." : "Find My Generation"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {generation && (
        <div
          key={submissionCount}
          className="mt-8 text-center animate-in fade-in-0 duration-700"
        >
          <p className="text-lg text-foreground/80">
            You belong to...
          </p>
          <p className="mt-2 inline-block rounded-lg bg-primary px-6 py-3 text-4xl font-bold font-headline text-primary-foreground shadow-lg">
            {generation}
          </p>
        </div>
      )}
    </main>
  );
}
