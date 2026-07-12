import React from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  useSubmitFeedback, 
  useListCourses, 
  useListStudents,
  useListFeedbackCategories 
} from "@workspace/api-client-react";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Star, Loader2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const formSchema = z.object({
  course_id: z.coerce.number().min(1, "Please select a course"),
  student_id: z.coerce.number().optional().nullable(),
  category_id: z.coerce.number().optional().nullable(),
  rating: z.number().min(1).max(5),
  title: z.string().max(300).optional(),
  comment: z.string().optional(),
  anonymous: z.boolean().default(false),
  sentiment: z.enum(["positive", "neutral", "negative"]).optional().nullable()
});

type FormValues = z.infer<typeof formSchema>;

export default function NewFeedbackPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { data: coursesData } = useListCourses({ page: 1, page_size: 100 });
  const { data: studentsData } = useListStudents({ page: 1, page_size: 100 });
  const { data: categoriesData } = useListFeedbackCategories();
  
  const submitFeedback = useSubmitFeedback();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: 5,
      anonymous: false,
      title: "",
      comment: "",
      sentiment: "neutral"
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await submitFeedback.mutateAsync({ data });
      toast({
        title: "Feedback recorded",
        description: "The entry has been successfully saved to the system.",
      });
      setLocation("/feedback");
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "There was an error saving the feedback. Please try again.",
        variant: "destructive"
      });
    }
  };

  const watchAnonymous = form.watch("anonymous");

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500 py-8">
      <div>
        <Link href="/feedback" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group mb-6">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Inbox
        </Link>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Record Feedback</h1>
        <p className="text-muted-foreground mt-2">Manual entry for student feedback submitted outside the portal.</p>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm p-6 sm:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Context Section */}
            <div className="space-y-6">
              <h3 className="text-sm font-display font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
                Context
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="course_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course *</FormLabel>
                      <Select 
                        onValueChange={(v) => field.onChange(parseInt(v, 10))} 
                        value={field.value?.toString() || ""}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Select course" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {coursesData?.items?.map(course => (
                            <SelectItem key={course.id} value={course.id.toString()}>
                              {course.code} - {course.name}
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
                  name="category_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select 
                        onValueChange={(v) => field.onChange(v && v !== "none" ? parseInt(v, 10) : null)} 
                        value={field.value ? field.value.toString() : "none"}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Uncategorized" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="none">Uncategorized</SelectItem>
                          {categoriesData?.map(cat => (
                            <SelectItem key={cat.id} value={cat.id.toString()}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-secondary/30 rounded-lg border border-border">
                <FormField
                  control={form.control}
                  name="anonymous"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border border-border bg-background p-4 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Anonymous</FormLabel>
                        <FormDescription>
                          Hide student identity
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {!watchAnonymous && (
                  <FormField
                    control={form.control}
                    name="student_id"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student</FormLabel>
                        <Select 
                          onValueChange={(v) => field.onChange(v ? parseInt(v, 10) : null)} 
                          value={field.value?.toString() || ""}
                        >
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select student" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {studentsData?.items?.map(student => (
                              <SelectItem key={student.id} value={student.id.toString()}>
                                {student.name} ({student.student_number || 'No ID'})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </div>

            {/* Assessment Section */}
            <div className="space-y-6">
              <h3 className="text-sm font-display font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
                Assessment
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rating *</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2 h-10">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => field.onChange(star)}
                              className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                            >
                              <Star 
                                className={`h-8 w-8 ${star <= field.value ? "fill-accent text-accent" : "text-muted-foreground/30"}`} 
                              />
                            </button>
                          ))}
                          <span className="ml-3 font-mono font-medium text-lg">{field.value}.0</span>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sentiment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Analyzed Sentiment</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        value={field.value || "neutral"}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Select sentiment" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="positive">Positive</SelectItem>
                          <SelectItem value="neutral">Neutral</SelectItem>
                          <SelectItem value="negative">Negative</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Summary / Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Brief summary of feedback..." className="bg-background" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detailed Comments</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Full feedback text..." 
                        className="min-h-[150px] resize-y bg-background" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="pt-6 border-t border-border flex justify-end gap-4">
              <Link href="/feedback" className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-secondary transition-colors">
                Cancel
              </Link>
              <button 
                type="submit" 
                disabled={submitFeedback.isPending}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50"
              >
                {submitFeedback.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Feedback Record
              </button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
