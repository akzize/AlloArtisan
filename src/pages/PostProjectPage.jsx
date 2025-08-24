
import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Loader2, Send } from 'lucide-react';

const PostProjectPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { toast } = useToast();
    const [categories, setCategories] = useState([]);
    const [cities] = useState(['Montréal', 'Québec', 'Laval', 'Gatineau', 'Longueuil', 'Sherbrooke', 'Autre']);

    useEffect(() => {
        if (!user) {
            toast({
                title: 'Accès non autorisé',
                description: 'Vous devez être connecté pour publier un projet.',
                variant: 'destructive'
            });
            navigate('/login');
        }

        const fetchCategories = async () => {
            const { data, error } = await supabase.from('artisan_categories').select('name_fr').order('name_fr');
            if (error) {
                toast({ title: 'Erreur', description: 'Impossible de charger les catégories.' });
            } else {
                setCategories(data.map(c => c.name_fr));
            }
        };
        fetchCategories();
    }, [user, navigate, toast]);

    const projectSchema = useMemo(() => z.object({
        title: z.string().min(10, { message: 'Le titre doit faire au moins 10 caractères.' }),
        description: z.string().min(30, { message: 'La description doit faire au moins 30 caractères.' }),
        category: z.string({ required_error: 'Veuillez sélectionner une catégorie.' }),
        city: z.string({ required_error: 'Veuillez sélectionner une ville.' }),
        budget: z.string().optional(),
    }), []);

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(projectSchema),
        defaultValues: { title: '', description: '', category: '', city: '', budget: '' }
    });

    const onSubmit = async (data) => {
        if (!user) return;
        try {
            const { error } = await supabase.from('projects').insert([{ 
                ...data,
                client_id: user.id
            }]);

            if (error) throw error;

            toast({
                title: 'Projet publié !',
                description: 'Votre annonce est maintenant visible par les artisans qualifiés. Les notifications par email seront bientôt envoyées.',
            });
            navigate('/dashboard');

        } catch (error) {
            toast({
                title: 'Erreur de publication',
                description: error.message || 'Une erreur est survenue.',
                variant: 'destructive',
            });
        }
    };

    return (
        <>
            <Helmet>
                <title>Publier un projet | AlloArtisan</title>
                <meta name="description" content="Publiez votre projet de travaux, rénovation ou dépannage et recevez des devis d'artisans qualifiés au Québec." />
            </Helmet>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />
                <main className="flex-grow container mx-auto px-4 py-8">
                    <div className="max-w-2xl mx-auto">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl">Décrivez votre projet</CardTitle>
                                <CardDescription>Publiez une annonce et recevez des offres d'artisans qualifiés.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div>
                                        <Label htmlFor="title">Titre de l'annonce</Label>
                                        <Controller name="title" control={control} render={({ field }) => <Input id="title" {...field} placeholder="Ex: Rénovation complète de salle de bain" />} />
                                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="category">Catégorie de travaux</Label>
                                        <Controller name="category" control={control} render={({ field }) => (
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger><SelectValue placeholder="Choisir une catégorie..." /></SelectTrigger>
                                                <SelectContent>
                                                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        )} />
                                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="description">Description détaillée</Label>
                                        <Controller name="description" control={control} render={({ field }) => <Textarea id="description" {...field} placeholder="Incluez les dimensions, les matériaux souhaités, l'état actuel et tout autre détail pertinent." rows={6} />} />
                                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <Label htmlFor="city">Ville</Label>
                                            <Controller name="city" control={control} render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <SelectTrigger><SelectValue placeholder="Choisir une ville..." /></SelectTrigger>
                                                    <SelectContent>
                                                        {cities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            )} />
                                            {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="budget">Budget estimé (optionnel)</Label>
                                            <Controller name="budget" control={control} render={({ field }) => <Input id="budget" {...field} placeholder="Ex: 2000$ - 3000$" />} />
                                            {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>}
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full btn-gradient" disabled={isSubmitting}>
                                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                                        Publier l'annonce
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
};

export default PostProjectPage;
