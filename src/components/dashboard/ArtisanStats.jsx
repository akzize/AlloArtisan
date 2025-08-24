import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, MessageSquare, Star, BarChart3, TrendingUp } from 'lucide-react';

const ArtisanStats = () => {
    const artisanStats = {
        profileViews: 1247,
        contactRequests: 23,
        averageRating: 4.8,
        monthlyEarnings: 8450,
    };

    const statCards = [
        { title: "Vues du profil", value: artisanStats.profileViews.toLocaleString(), icon: Eye, trend: "+12% ce mois", color: "text-blue-600" },
        { title: "Demandes de contact", value: artisanStats.contactRequests, icon: MessageSquare, subtext: "Cette semaine", color: "text-green-600" },
        { title: "Note moyenne", value: `${artisanStats.averageRating}/5`, icon: Star, subtext: "Sur 89 avis", color: "text-yellow-500" },
        { title: "Revenus ce mois", value: `${artisanStats.monthlyEarnings.toLocaleString()}$`, icon: BarChart3, trend: "+8% vs mois dernier", color: "text-purple-600" }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((card, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">{card.title}</p>
                                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                                </div>
                                <card.icon className={`w-8 h-8 ${card.color}`} />
                            </div>
                            <div className="flex items-center mt-2">
                                {card.trend && <TrendingUp className="w-4 h-4 text-green-500 mr-1" />}
                                {card.trend && <span className="text-sm text-green-500">{card.trend}</span>}
                                {card.subtext && <span className="text-sm text-gray-500">{card.subtext}</span>}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
};

export default ArtisanStats;