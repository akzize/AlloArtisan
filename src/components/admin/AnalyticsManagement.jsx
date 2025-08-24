import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const AnalyticsManagement = () => {
    const { toast } = useToast();
    const { t } = useLanguage();
    
    const stats = {
        messagesThisMonth: 8934,
        activeSubscriptions: 423,
    };

    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Statistiques d'utilisation</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span>Messages envoyés ce mois</span>
                            <span className="font-semibold">{stats.messagesThisMonth.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Abonnements actifs</span>
                            <span className="font-semibold">{stats.activeSubscriptions}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Taux de conversion</span>
                            <span className="font-semibold">12.5%</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Graphiques de performance</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-48 flex items-center justify-center text-gray-500">
                        Graphiques d'analytiques
                        <br />
                        <Button variant="link" onClick={() => handleFeatureClick('detailed-analytics')} className="mt-2">
                            Voir les détails
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AnalyticsManagement;