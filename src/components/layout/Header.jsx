import React from 'react';
    import { Link } from 'react-router-dom';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { LogIn, UserPlus, Globe } from 'lucide-react';
    import { useToast } from "@/components/ui/use-toast";

    const Header = ({ language, toggleLanguage }) => {
        const { toast } = useToast();

        const handleFeatureClick = () => {
            toast({
                title: "🚧 Fonctionnalité à venir !",
                description: "Cette fonctionnalité n'est pas encore implémentée, mais vous pouvez la demander dans votre prochain message ! 🚀",
            });
        };

        const content = {
            fr: {
                title: 'AlloArtisan',
                home: 'Accueil',
                artisans: 'Trouver un artisan',
                proArea: 'Espace Pro',
                login: 'Connexion',
                signup: 'Inscription',
            },
            en: {
                title: 'AlloArtisan',
                home: 'Home',
                artisans: 'Find a Contractor',
                proArea: 'Pro Area',
                login: 'Login',
                signup: 'Sign Up',
            }
        };

        const selectedContent = content[language];

        return (
            <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <motion.div whileHover={{ scale: 1.05 }}>
                        <Link to="/" className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {selectedContent.title}
                        </Link>
                    </motion.div>
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 transition-colors">{selectedContent.home}</Link>
                        <button onClick={handleFeatureClick} className="text-gray-600 dark:text-gray-300 hover:text-purple-500 transition-colors">{selectedContent.artisans}</button>
                        <Link to="/abonnement" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 transition-colors">{selectedContent.proArea}</Link>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Button variant="ghost" size="icon" onClick={toggleLanguage}>
                            <Globe className="h-5 w-5" />
                            <span className="sr-only">Change language</span>
                        </Button>
                        <Button variant="outline" onClick={handleFeatureClick}>
                            <LogIn className="mr-2 h-4 w-4" /> {selectedContent.login}
                        </Button>
                        <Button onClick={handleFeatureClick}>
                            <UserPlus className="mr-2 h-4 w-4" /> {selectedContent.signup}
                        </Button>
                    </div>
                </nav>
            </header>
        );
    };

    export default Header;