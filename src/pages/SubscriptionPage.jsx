import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Check, Star, Crown, Zap, Shield, MessageSquare, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';

const SubscriptionPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();

  const plans = {
    basic: {
      name: 'Plan Basique',
      icon: Shield,
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Parfait pour commencer',
      features: [
        'Profil de base',
        'Recherche d\'artisans',
        'Messagerie limitée (5 conversations/mois)',
        'Support par email'
      ],
      limitations: [
        'Pas d\'accès aux coordonnées directes',
        'Pas de badge premium',
        'Pas d\'analytiques'
      ]
    },
    premium: {
      name: 'Plan Premium',
      icon: Star,
      monthlyPrice: 29.99,
      yearlyPrice: 299.99,
      description: 'Le plus populaire',
      popular: true,
      features: [
        'Tout du plan Basique',
        'Messagerie illimitée',
        'Accès aux coordonnées directes',
        'Badge premium sur le profil',
        'Priorité dans les résultats de recherche',
        'Support prioritaire',
        'Analytiques de base'
      ]
    },
    pro: {
      name: 'Plan Professionnel',
      icon: Crown,
      monthlyPrice: 59.99,
      yearlyPrice: 599.99,
      description: 'Pour les professionnels sérieux',
      features: [
        'Tout du plan Premium',
        'Portfolio illimité',
        'Gestion multi-projets',
        'Analytiques avancées',
        'API access',
        'Support téléphonique 24/7',
        'Formation personnalisée',
        'Gestionnaire de compte dédié'
      ]
    }
  };

  const handleSubscribe = (planKey) => {
    if (planKey === 'basic') {
      toast({
        title: 'Plan Basique',
        description: 'Vous utilisez déjà le plan basique gratuit !',
      });
      return;
    }

    toast({
      title: t('notImplemented'),
      description: 'L\'intégration Stripe sera disponible bientôt !',
    });
  };

  const getCurrentPlan = () => {
    return user?.user_metadata?.subscription || 'basic';
  };

  const getDiscount = () => {
    return billingCycle === 'yearly' ? 17 : 0; // ~17% discount for yearly
  };

  return (
    <>
      <Helmet>
        <title>Abonnements Premium | AlloArtisan</title>
        <meta name="description" content="Découvrez nos plans d'abonnement pour artisans et clients. Accès premium, messagerie illimitée, analytiques avancées." />
        <meta name="keywords" content="abonnement artisan Québec, plan premium AlloArtisan, subscription contractor Quebec" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t('subscriptionTitle')}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Choisissez le plan qui correspond à vos besoins et développez votre activité sur AlloArtisan
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                {t('monthly')}
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  billingCycle === 'yearly' ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm ${billingCycle === 'yearly' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                {t('yearly')}
              </span>
              {billingCycle === 'yearly' && (
                <Badge className="bg-green-100 text-green-800">
                  Économisez {getDiscount()}%
                </Badge>
              )}
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {Object.entries(plans).map(([planKey, plan], index) => (
              <motion.div
                key={planKey}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <Card className={`h-full ${plan.popular ? 'ring-2 ring-blue-600 shadow-xl' : 'shadow-lg'} card-hover`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-600 text-white px-4 py-1">
                        Le plus populaire
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-8">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      plan.popular ? 'bg-blue-600' : 'bg-gray-100'
                    }`}>
                      <plan.icon className={`w-8 h-8 ${plan.popular ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </CardTitle>
                    
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    
                    <div className="text-center">
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-gray-900">
                          ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        <span className="text-gray-600 ml-2">
                          /{billingCycle === 'monthly' ? 'mois' : 'an'}
                        </span>
                      </div>
                      {billingCycle === 'yearly' && plan.monthlyPrice > 0 && (
                        <p className="text-sm text-gray-500 mt-1">
                          ${(plan.yearlyPrice / 12).toFixed(2)}/mois facturé annuellement
                        </p>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                      {plan.limitations && plan.limitations.map((limitation, limitIndex) => (
                        <li key={limitIndex} className="flex items-start opacity-60">
                          <span className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-gray-400">×</span>
                          <span className="text-gray-500 line-through">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      className={`w-full ${
                        plan.popular 
                          ? 'btn-gradient' 
                          : getCurrentPlan() === planKey
                          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          : 'border border-gray-300 hover:bg-gray-50'
                      }`}
                      onClick={() => handleSubscribe(planKey)}
                      disabled={getCurrentPlan() === planKey}
                    >
                      {getCurrentPlan() === planKey 
                        ? 'Plan actuel' 
                        : planKey === 'basic' 
                        ? 'Plan gratuit' 
                        : 'Choisir ce plan'
                      }
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Features Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-2xl">
                  Comparaison détaillée des fonctionnalités
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-4 px-4">Fonctionnalité</th>
                        <th className="text-center py-4 px-4">Basique</th>
                        <th className="text-center py-4 px-4">Premium</th>
                        <th className="text-center py-4 px-4">Professionnel</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b">
                        <td className="py-3 px-4">Profil personnalisé</td>
                        <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                        <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                        <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Conversations par mois</td>
                        <td className="text-center py-3 px-4">5</td>
                        <td className="text-center py-3 px-4">Illimitées</td>
                        <td className="text-center py-3 px-4">Illimitées</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Badge premium</td>
                        <td className="text-center py-3 px-4">×</td>
                        <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                        <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Analytiques</td>
                        <td className="text-center py-3 px-4">×</td>
                        <td className="text-center py-3 px-4">Basiques</td>
                        <td className="text-center py-3 px-4">Avancées</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Support</td>
                        <td className="text-center py-3 px-4">Email</td>
                        <td className="text-center py-3 px-4">Prioritaire</td>
                        <td className="text-center py-3 px-4">24/7 + Téléphone</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Questions fréquentes
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Puis-je changer de plan à tout moment ?
                  </h3>
                  <p className="text-gray-600">
                    Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. 
                    Les changements prennent effet immédiatement.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Y a-t-il une période d'essai gratuite ?
                  </h3>
                  <p className="text-gray-600">
                    Nous offrons 14 jours d'essai gratuit pour tous les plans premium. 
                    Aucune carte de crédit requise.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Comment fonctionne la facturation ?
                  </h3>
                  <p className="text-gray-600">
                    La facturation est automatique et sécurisée via Stripe. 
                    Vous recevrez une facture par email à chaque renouvellement.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Puis-je annuler mon abonnement ?
                  </h3>
                  <p className="text-gray-600">
                    Oui, vous pouvez annuler à tout moment depuis votre tableau de bord. 
                    Votre accès premium reste actif jusqu'à la fin de la période payée.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default SubscriptionPage;