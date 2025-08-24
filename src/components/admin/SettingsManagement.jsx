import React from 'react';
import { Settings, Shield, DollarSign, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const SettingsManagement = () => {
    const { toast } = useToast();
    const { t } = useLanguage();

    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    const settingsOptions = [
        { icon: Settings, label: 'Configuration générale', feature: 'platform-settings' },
        { icon: Shield, label: 'Sécurité et modération', feature: 'security-settings' },
        { icon: DollarSign, label: 'Gestion des paiements', feature: 'payment-settings' },
        { icon: MessageSquare, label: 'Notifications système', feature: 'notification-settings' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Paramètres de la plateforme</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {settingsOptions.map((option, index) => (
                        <Button 
                            key={index}
                            variant="outline" 
                            className="w-full justify-start"
                            onClick={() => handleFeatureClick(option.feature)}
                        >
                            <option.icon className="w-4 h-4 mr-2" />
                            {option.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default SettingsManagement;