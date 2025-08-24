import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, MessageSquare, Heart, Star } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const ClientDashboard = () => {
    const { toast } = useToast();
    const { t } = useLanguage();
    
    const handleFeatureClick = () => {
        toast({ title: t('notImplemented') });
    };

    const recentProjects = [
        { id: 1, title: 'Rénovation cuisine', status: 'Devis en attente', artisans: 3 },
        { id: 2, title: 'Réparation fuite toiture', status: 'Terminé', artisans: 1 }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            Mes projets
                            <Button asChild>
                                <Link to="/post-project">
                                    <Plus className="w-4 h-4 mr-2" />Publier un projet
                                </Link>
                            </Button>
                        </CardTitle>
                        <CardDescription>
                            Gérez vos annonces de travaux et consultez les devis des artisans.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentProjects.length > 0 ? (
                             <div className="space-y-4">
                                {recentProjects.map((project) => (
                                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div>
                                            <h4 className="font-semibold">{project.title}</h4>
                                            <p className="text-sm text-gray-600">{project.artisans} artisan(s) ont répondu</p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${project.status === 'Terminé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{project.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="mb-4">Vous n'avez aucun projet en cours.</p>
                                <Button asChild>
                                    <Link to="/post-project">
                                        <Plus className="w-4 h-4 mr-2" />Publier mon premier projet
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            <div>
                 <Card>
                    <CardHeader><CardTitle>Accès rapide</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full justify-start" onClick={handleFeatureClick}>
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Mes messages
                        </Button>
                        <Button variant="outline" className="w-full justify-start" onClick={handleFeatureClick}>
                            <Heart className="w-4 h-4 mr-2" />
                            Mes artisans favoris
                        </Button>
                        <Button asChild variant="outline" className="w-full justify-start">
                            <Link to="/reviews">
                                <Star className="w-4 h-4 mr-2" />
                                Mes évaluations
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default ClientDashboard;