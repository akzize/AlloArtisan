import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Settings, Bell, Star, Briefcase, MessageSquare } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import ArtisanStats from './ArtisanStats';
import { Link } from 'react-router-dom';

const ArtisanDashboard = () => {
    const { toast } = useToast();
    const { t } = useLanguage();

    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    const recentProjects = [
        { id: 1, title: 'Rénovation salle de bain', client: 'Sophie Tremblay', status: 'Devis envoyé', budget: '~3500$', location: 'Montréal' },
        { id: 2, title: 'Installation électrique complète', client: 'Pierre Gagnon', status: 'Contacté', budget: '~1200$', location: 'Québec' }
    ];

    return (
        <>
            <ArtisanStats />
            <Tabs defaultValue="projects" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                    <TabsTrigger value="projects">Nouvelles Annonces</TabsTrigger>
                    <TabsTrigger value="reviews">Évaluations</TabsTrigger>
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                    <TabsTrigger value="analytics">Analytiques</TabsTrigger>
                    <TabsTrigger value="settings">Paramètres</TabsTrigger>
                </TabsList>
                <TabsContent value="projects">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                Annonces pertinentes pour vous
                                <Button onClick={() => handleFeatureClick('new-project')} variant="outline"><Briefcase className="w-4 h-4 mr-2" />Voir tous les projets</Button>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentProjects.map((project) => (
                                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div>
                                            <h4 className="font-semibold">{project.title}</h4>
                                            <p className="text-sm text-gray-600">Par: {project.client} • {project.location}</p>
                                            <p className="text-sm font-medium mt-1">Budget estimé: {project.budget}</p>
                                        </div>
                                        <div className="text-right">
                                             <Button onClick={() => handleFeatureClick('view-details')}>Voir les détails</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="reviews">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                Mes Évaluations
                                <Button asChild variant="outline">
                                    <Link to="/reviews">
                                        <Star className="w-4 h-4 mr-2" />Voir toutes les évaluations
                                    </Link>
                                </Button>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="text-center py-8 text-gray-500">Aucune nouvelle évaluation.</div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="messages">
                    <Card>
                        <CardHeader><CardTitle>Messages récents</CardTitle></CardHeader>
                        <CardContent>
                           <div className="text-center py-8 text-gray-500">Aucun nouveau message.</div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="analytics">
                     <Card>
                        <CardHeader><CardTitle>Évolution mensuelle</CardTitle></CardHeader>
                        <CardContent>
                            <div className="h-48 flex items-center justify-center text-gray-500">
                                Graphique des revenus mensuels
                                <br />
                                <Button variant="link" onClick={() => handleFeatureClick('analytics')} className="mt-2">Voir les détails</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="settings">
                    <Card>
                        <CardHeader><CardTitle>Paramètres du compte</CardTitle></CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <Button variant="outline" className="w-full justify-start" onClick={() => handleFeatureClick('profile-settings')}><Settings className="w-4 h-4 mr-2" />Modifier le profil</Button>
                                <Button variant="outline" className="w-full justify-start" onClick={() => handleFeatureClick('notifications')}><Bell className="w-4 h-4 mr-2" />Notifications</Button>
                                <Button variant="outline" className="w-full justify-start" onClick={() => handleFeatureClick('subscription')}><Star className="w-4 h-4 mr-2" />Gérer l'abonnement</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    );
};

export default ArtisanDashboard;