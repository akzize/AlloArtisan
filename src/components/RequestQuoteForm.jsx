import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Loader2, Send } from 'lucide-react';

const quoteSchema = z.object({
  projectName: z.string().min(5, { message: 'Le nom du projet doit contenir au moins 5 caractères.' }),
  projectDescription: z.string().min(20, { message: 'La description doit contenir au moins 20 caractères.' }),
  clientEmail: z.string().email({ message: 'Veuillez entrer une adresse email valide.' }),
});

const RequestQuoteForm = ({ artisan }) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      projectName: '',
      projectDescription: '',
      clientEmail: user?.email || '',
    },
  });

  const onSubmit = async (data) => {
    // This is a mock submission. In a real app, you would use a Supabase Edge Function
    // to send an email via a service like Resend or Brevo.
    console.log('Quote request submitted:', {
      artisanId: artisan.id,
      artisanEmail: 'artisan-email@example.com', // In real app, get this from a secure table
      ...data,
    });

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    toast({
      title: 'Devis envoyé !',
      description: `Votre demande de devis a été envoyée à ${artisan.first_name}. Il vous contactera bientôt.`,
    });
    reset();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="btn-gradient w-full"><Send className="w-4 h-4 mr-2" />Demander un devis</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Demander un devis à {artisan.first_name}</DialogTitle>
          <DialogDescription>
            Décrivez votre projet et l'artisan vous contactera directement par email.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="projectName">Nom du projet</Label>
            <Input id="projectName" {...register('projectName')} placeholder="Ex: Rénovation de cuisine" />
            {errors.projectName && <p className="text-red-500 text-xs">{errors.projectName.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="projectDescription">Description de votre projet</Label>
            <Textarea id="projectDescription" {...register('projectDescription')} placeholder="Décrivez les travaux à réaliser, les dimensions, les matériaux souhaités, etc." />
            {errors.projectDescription && <p className="text-red-500 text-xs">{errors.projectDescription.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="clientEmail">Votre email de contact</Label>
            <Input id="clientEmail" type="email" {...register('clientEmail')} />
            {errors.clientEmail && <p className="text-red-500 text-xs">{errors.clientEmail.message}</p>}
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Envoyer la demande
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RequestQuoteForm;