import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

const TermsPage = () => {
  const { language } = useLanguage();
  const pageTitle = language === 'fr' ? 'Conditions Générales d\'Utilisation | AlloArtisan' : 'Terms of Service | AlloArtisan';
  const pageDescription = language === 'fr' ? 'Consultez les conditions générales d\'utilisation de la plateforme AlloArtisan.' : 'Read the terms and conditions for using the AlloArtisan platform.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose lg:prose-xl">
            <h1>{pageTitle}</h1>
            <p className="text-gray-500">{language === 'fr' ? 'Dernière mise à jour : 25 juillet 2025' : 'Last updated: July 25, 2025'}</p>

            <h2>{language === 'fr' ? '1. Introduction' : '1. Introduction'}</h2>
            <p>{language === 'fr' ? 'Bienvenue sur AlloArtisan. En utilisant notre plateforme, vous acceptez de vous conformer à ces conditions d\'utilisation. Veuillez les lire attentivement.' : 'Welcome to AlloArtisan. By using our platform, you agree to comply with these terms of service. Please read them carefully.'}</p>

            <h2>{language === 'fr' ? '2. Services' : '2. Services'}</h2>
            <p>{language === 'fr' ? 'AlloArtisan est une plateforme qui met en relation des clients avec des artisans. Nous ne sommes pas partie prenante aux contrats conclus entre les utilisateurs.' : 'AlloArtisan is a platform that connects clients with contractors. We are not a party to the contracts concluded between users.'}</p>

            <h2>{language === 'fr' ? '3. Comptes Utilisateurs' : '3. User Accounts'}</h2>
            <p>{language === 'fr' ? 'Vous êtes responsable de la confidentialité de votre compte et de votre mot de passe. Les artisans doivent fournir des informations exactes et se soumettre à notre processus de vérification.' : 'You are responsible for the confidentiality of your account and password. Contractors must provide accurate information and submit to our verification process.'}</p>

            <h2>{language === 'fr' ? '4. Paiements' : '4. Payments'}</h2>
            <p>{language === 'fr' ? 'Les paiements pour les services des artisans sont gérés directement entre le client et l\'artisan. Les abonnements pour les artisans sont gérés via notre plateforme et sont non-remboursables, sauf indication contraire.' : 'Payments for contractor services are managed directly between the client and the contractor. Subscriptions for contractors are managed through our platform and are non-refundable, unless otherwise stated.'}</p>
            
            <h2>{language === 'fr' ? '5. Conduite des Utilisateurs' : '5. User Conduct'}</h2>
            <p>{language === 'fr' ? 'Il est interdit d\'utiliser la plateforme à des fins illégales, de harceler d\'autres utilisateurs ou de publier du contenu inapproprié.' : 'It is prohibited to use the platform for illegal purposes, to harass other users, or to post inappropriate content.'}</p>

            <h2>{language === 'fr' ? '6. Limitation de Responsabilité' : '6. Limitation of Liability'}</h2>
            <p>{language === 'fr' ? 'AlloArtisan ne peut être tenu responsable des litiges entre utilisateurs, de la qualité des travaux effectués par les artisans, ou de tout dommage direct ou indirect résultant de l\'utilisation de la plateforme.' : 'AlloArtisan cannot be held responsible for disputes between users, the quality of work performed by contractors, or any direct or indirect damage resulting from the use of the platform.'}</p>

            <h2>{language === 'fr' ? '7. Modifications des Conditions' : '7. Changes to Terms'}</h2>
            <p>{language === 'fr' ? 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les utilisateurs seront informés des changements importants.' : 'We reserve the right to modify these terms at any time. Users will be informed of significant changes.'}</p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default TermsPage;