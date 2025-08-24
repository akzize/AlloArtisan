import React from 'react';
    import { Link } from 'react-router-dom';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { AlertTriangle } from 'lucide-react';
    import { Button } from '@/components/ui/button';

    const NotFoundPage = ({ language }) => {
        const content = {
            fr: {
                helmet: {
                    title: "404 Page non trouvée - AlloArtisan",
                    description: "La page que vous cherchez n'existe pas ou a été déplacée."
                },
                title: "404",
                subtitle: "Oups ! Page non trouvée.",
                description: "La page que vous recherchez semble s'être égarée dans le cyberespace.",
                button: "Retour à l'accueil"
            },
            en: {
                helmet: {
                    title: "404 Page Not Found - AlloArtisan",
                    description: "The page you are looking for does not exist or has been moved."
                },
                title: "404",
                subtitle: "Oops! Page Not Found.",
                description: "The page you are looking for seems to have gotten lost in cyberspace.",
                button: "Back to Home"
            }
        };

        const selectedContent = content[language];

        return (
            <>
                <Helmet>
                    <title>{selectedContent.helmet.title}</title>
                    <meta name="description" content={selectedContent.helmet.description} />
                </Helmet>
                <div className="container mx-auto px-6 py-24 flex items-center justify-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-md"
                    >
                        <AlertTriangle className="mx-auto h-24 w-24 text-yellow-400" />
                        <h1 className="mt-6 text-6xl font-extrabold text-gray-900 dark:text-white">{selectedContent.title}</h1>
                        <p className="mt-4 text-2xl font-semibold text-gray-700 dark:text-gray-200">{selectedContent.subtitle}</p>
                        <p className="mt-2 text-gray-500 dark:text-gray-400">{selectedContent.description}</p>
                        <Button asChild className="mt-8">
                            <Link to="/">{selectedContent.button}</Link>
                        </Button>
                    </motion.div>
                </div>
            </>
        );
    };

    export default NotFoundPage;