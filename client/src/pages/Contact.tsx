import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type ReactNode } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useSendMessage, useSettings } from "@/hooks/use-content";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  subject: z.string().min(5, "Le sujet est requis"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caracteres"),
});

export default function Contact() {
  const { mutate: sendMessage, isPending } = useSendMessage();
  const { data: settings } = useSettings();

  const contactEmail = settings?.contactEmail || "contact@digitalservices.com";
  const contactPhone = settings?.contactPhone || "+33 1 23 45 67 89";
  const address = settings?.address || "123 Avenue de l'Innovation, Paris";
  const whatsappUrl = settings?.whatsapp || "https://wa.me/33123456789";
  const telegramUrl = settings?.telegram || "https://t.me/digitalservices";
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
      onSuccess: () => form.reset(),
    });
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground">Parlons de votre projet</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Decrivez votre besoin. Notre equipe vous recontacte rapidement avec une proposition adaptee.
                </p>
              </div>

              <div className="space-y-4">
                <InfoCard
                  icon={<Mail className="h-6 w-6" />}
                  title="Email"
                  subtitle="Notre equipe est a votre ecoute."
                  content={<a href={`mailto:${contactEmail}`} className="text-primary font-medium hover:underline">{contactEmail}</a>}
                />
                <InfoCard
                  icon={<Phone className="h-6 w-6" />}
                  title="Telephone"
                  subtitle="Du lundi au vendredi, 9h a 18h."
                  content={<a href={`tel:${contactPhone}`} className="text-primary font-medium hover:underline">{contactPhone}</a>}
                />
                <InfoCard
                  icon={<MapPin className="h-6 w-6" />}
                  title="Bureau"
                  subtitle="Passez nous voir sur rendez-vous."
                  content={<span className="text-foreground font-medium">{address}</span>}
                />
                <InfoCard
                  icon={<MessageCircle className="h-6 w-6" />}
                  title="Messagerie"
                  subtitle="Canaux directs de discussion."
                  content={
                    <div className="flex flex-wrap gap-4">
                      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-primary font-medium hover:underline">
                        WhatsApp
                      </a>
                      <a href={telegramUrl} target="_blank" rel="noreferrer" className="text-primary font-medium hover:underline">
                        Telegram
                      </a>
                    </div>
                  }
                />
              </div>
            </div>

            <div className="content-box">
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
                            <Input placeholder="Jean Dupont" className="bg-slate-50 border-transparent ring-1 ring-slate-200/70 focus:bg-white transition-all" {...field} />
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
                            <Input placeholder="jean@exemple.com" className="bg-slate-50 border-transparent ring-1 ring-slate-200/70 focus:bg-white transition-all" {...field} />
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
                          <Input placeholder="Demande de devis..." className="bg-slate-50 border-transparent ring-1 ring-slate-200/70 focus:bg-white transition-all" {...field} />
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
                          <Textarea placeholder="Decrivez votre projet..." className="min-h-[150px] bg-slate-50 border-transparent ring-1 ring-slate-200/70 focus:bg-white transition-all" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/20" disabled={isPending}>
                    {isPending ? "Envoi en cours..." : <>Envoyer le message <Send className="ml-2 h-4 w-4" /></>}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          <section className="content-box p-0 overflow-hidden">
            <iframe
              title="Localisation Digital Services"
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.28%2C48.84%2C2.38%2C48.90&layer=mapnik"
              className="w-full h-[320px]"
              loading="lazy"
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function InfoCard({
  icon,
  title,
  subtitle,
  content,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  content: ReactNode;
}) {
  return (
    <div className="content-box-compact flex items-start gap-4">
      <div className="bg-white p-3 rounded-full shadow-sm text-primary">{icon}</div>
      <div>
        <h3 className="font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground mb-1">{subtitle}</p>
        {content}
      </div>
    </div>
  );
}
