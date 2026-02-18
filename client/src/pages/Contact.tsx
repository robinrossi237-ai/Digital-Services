import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useSendMessage } from "@/hooks/use-content";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  subject: z.string().min(5, "Le sujet est requis"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

export default function Contact() {
  const { mutate: sendMessage, isPending } = useSendMessage();
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof contactSchema>) {
    sendMessage(values, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Col - Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground">Parlons de votre projet</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Vous avez une idée ? Un projet ? Ou simplement envie de dire bonjour ? 
                  Remplissez le formulaire et notre équipe vous recontactera sous 24h.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/20">
                  <div className="bg-white p-3 rounded-full shadow-sm text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground mb-1">Notre équipe est à votre écoute.</p>
                    <a href="mailto:contact@digitalservices.com" className="text-primary font-medium hover:underline">contact@digitalservices.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/20">
                  <div className="bg-white p-3 rounded-full shadow-sm text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Bureau</h3>
                    <p className="text-muted-foreground mb-1">Venez nous rencontrer.</p>
                    <p className="text-foreground font-medium">123 Avenue de l'Innovation, Paris</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/20">
                  <div className="bg-white p-3 rounded-full shadow-sm text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Téléphone</h3>
                    <p className="text-muted-foreground mb-1">Du Lundi au Vendredi de 9h à 18h.</p>
                    <a href="tel:+33123456789" className="text-primary font-medium hover:underline">+33 1 23 45 67 89</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col - Form */}
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom complet</FormLabel>
                          <FormControl>
                            <Input placeholder="Jean Dupont" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" {...field} />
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
                            <Input placeholder="jean@exemple.com" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sujet</FormLabel>
                        <FormControl>
                          <Input placeholder="Demande de devis..." className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" {...field} />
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
                          <Textarea placeholder="Décrivez votre projet..." className="min-h-[150px] bg-slate-50 border-slate-200 focus:bg-white transition-colors" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/20" 
                    disabled={isPending}
                  >
                    {isPending ? "Envoi en cours..." : (
                      <>
                        Envoyer le message <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
