import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const AdminStats = () => {
    const stats = {
        totalUsers: 2847,
        totalArtisans: 1256,
        monthlyRevenue: 12650,
        pendingVerifications: 23,
        reportedProfiles: 5,
    };

    const statCards = [
        {
            title: "Utilisateurs totaux",
            value: stats.totalUsers.toLocaleString(),
            icon: Users,
            iconClass: "text-blue-600",
            trend: "+12% ce mois"
        },
        {
            title: "Artisans actifs",
            value: stats.totalArtisans.toLocaleString(),
            icon: UserCheck,
            iconClass: "text-green-600",
            subtext: `${stats.pendingVerifications} en attente`
        },
        {
            title: "Revenus mensuels",
            value: `${stats.monthlyRevenue.toLocaleString()}$`,
            icon: DollarSign,
            iconClass: "text-purple-600",
            trend: "+8% vs mois dernier"
        },
        {
            title: "Signalements",
            value: stats.reportedProfiles,
            icon: AlertTriangle,
            iconClass: "text-red-600",
            subtext: "Nécessite attention",
            subtextClass: "text-red-500"
        }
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
                                <card.icon className={`w-8 h-8 ${card.iconClass}`} />
                            </div>
                            <div className="flex items-center mt-2">
                                {card.trend && (
                                    <>
                                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                                        <span className="text-sm text-green-500">{card.trend}</span>
                                    </>
                                )}
                                {card.subtext && (
                                    <span className={`text-sm ${card.subtextClass || 'text-gray-500'}`}>{card.subtext}</span>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
};

export default AdminStats;