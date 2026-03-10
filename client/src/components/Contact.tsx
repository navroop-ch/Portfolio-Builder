import { Section } from "./Section";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Send } from "lucide-react";

export function Contact() {
  const { toast } = useToast();
  const mutation = useCreateContactMessage();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: InsertContactMessage) {
    mutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message sent!",
          description: "Thank you for reaching out. I'll get back to you soon.",
          duration: 5000,
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: error.message,
        });
      }
    });
  }

  return (
    <Section id="contact" title="Get in Touch" subtitle="Let's build something amazing together.">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold font-display text-foreground mb-4">Let's Connect</h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm always open to discussing new opportunities, whether it's product roles, 
              data science projects, or just chatting about technology. Feel free to reach 
              out through the form or my social channels.
            </p>
          </div>

          <div className="space-y-6">
            <a href="mailto:navroop.chandwani@mail.utoronto.ca" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <FaEnvelope className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <p className="text-foreground font-medium group-hover:text-primary transition-colors">navroop.chandwani@mail.utoronto.ca</p>
              </div>
            </a>
            
            <a href="https://www.linkedin.com/in/navroopchandwani/" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-foreground group-hover:bg-[#0A66C2] group-hover:text-white transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">LinkedIn</p>
                <p className="text-foreground font-medium group-hover:text-[#0A66C2] transition-colors">navroopchandwani</p>
              </div>
            </a>
            
            <a href="https://github.com/navroop-ch" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                <FaGithub className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">GitHub</p>
                <p className="text-foreground font-medium group-hover:text-foreground transition-colors">navroop-ch</p>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" className="rounded-xl bg-background/50 h-12" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="john@example.com" type="email" className="rounded-xl bg-background/50 h-12" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Hi Navroop, I'd like to discuss..." 
                        className="rounded-xl bg-background/50 min-h-[150px] resize-y" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                size="lg" 
                className="w-full rounded-xl gap-2 h-14 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={mutation.isPending || mutation.isSuccess}
              >
                {mutation.isPending ? "Sending..." : mutation.isSuccess ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Sent Successfully
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </Section>
  );
}
