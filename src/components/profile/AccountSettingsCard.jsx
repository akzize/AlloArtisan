import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const AccountSettingsCard = ({ profile, className }) => {
    const { toast } = useToast();
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={className}
        >
            <Card>
                <CardHeader>
                    <CardTitle>Paramètres du compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-medium">Abonnement</h4>
                            <p className="text-sm text-gray-600">
                                Plan {profile.subscription || 'basique'}
                            </p>
                        </div>
                        <Button 
                            variant="outline"
                            onClick={() => toast({ title: t('notImplemented') })}
                        >
                            Gérer
                        </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-medium">Notifications</h4>
                            <p className="text-sm text-gray-600">
                                Email et SMS
                            </p>
                        </div>
                        <Button 
                            variant="outline"
                            onClick={() => toast({ title: t('notImplemented') })}
                        >
                            Configurer
                        </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-medium">Confidentialité</h4>
                            <p className="text-sm text-gray-600">
                                Gestion des données
                            </p>
                        </div>
                        <Button 
                            variant="outline"
                            onClick={() => toast({ title: t('notImplemented') })}
                        >
                            Modifier
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default AccountSettingsCard;