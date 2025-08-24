import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

const PrivacyPage = () => {
  const { language } = useLanguage();
  const pageTitle = language === 'fr' ? 'Politique de Confidentialité | AlloArtisan' : 'Privacy Policy | AlloArtisan';
  const pageDescription = language === 'fr' ? 'Découvrez comment AlloArtisan protège vos données personnelles.' : 'Learn how AlloArtisan protects your personal data.';
  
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

            <h2>{language === 'fr' ? '1. Collecte des informations' : '1. Information Collection'}</h2>
            <p>{language === 'fr' ? 'Nous collectons les informations que vous nous fournissez lors de votre inscription (nom, email, téléphone), ainsi que les documents de vérification pour les artisans. Nous collectons également des données d\'utilisation pour améliorer nos services.' : 'We collect information you provide to us upon registration (name, email, phone), as well as verification documents for contractors. We also collect usage data to improve our services.'}</p>
            
            <h2>{language === 'fr' ? '2. Utilisation des informations' : '2. Use of Information'}</h2>
            <p>{language === 'fr' ? 'Vos informations sont utilisées pour :' : 'Your information is used to:'}</p>
            <ul>
              <li>{language === 'fr' ? 'Fournir et améliorer nos services de mise en relation.' : 'Provide and improve our matchmaking services.'}</li>
              <li>{language === 'fr' ? 'Vérifier l\'identité et les qualifications des artisans.' : 'Verify the identity and qualifications of contractors.'}</li>
              <li>{language === 'fr' ? 'Communiquer avec vous concernant votre compte ou nos services.' : 'Communicate with you regarding your account or our services.'}</li>
              <li>{language === 'fr' ? 'Personnaliser votre expérience sur la plateforme.' : 'Personalize your experience on the platform.'}</li>
            </ul>

            <h2>{language === 'fr' ? '3. Partage des informations' : '3. Information Sharing'}</h2>
            <p>{language === 'fr' ? 'Nous ne vendons ni ne louons vos informations personnelles. Les informations de profil sont visibles par les autres utilisateurs pour faciliter la mise en relation. Les documents de vérification ne sont accessibles qu\'à notre équipe de modération.' : 'We do not sell or rent your personal information. Profile information is visible to other users to facilitate connections. Verification documents are only accessible to our moderation team.'}</p>

            <h2>{language === 'fr' ? '4. Sécurité des données' : '4. Data Security'}</h2>
            <p>{language === 'fr' ? 'Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données contre l\'accès non autorisé, la modification, la divulgation ou la destruction. Toutes les données sensibles sont chiffrées.' : 'We implement technical and organizational security measures to protect your data against unauthorized access, modification, disclosure, or destruction. All sensitive data is encrypted.'}</p>

            <h2>{language === 'fr' ? '5. Vos droits' : '5. Your Rights'}</h2>
            <p>{language === 'fr' ? 'Conformément à la législation canadienne, vous avez le droit d\'accéder, de corriger ou de supprimer vos informations personnelles. Vous pouvez gérer la plupart de vos informations directement depuis votre profil.' : 'In accordance with Canadian law, you have the right to access, correct, or delete your personal information. You can manage most of your information directly from your profile.'}</p>

            <h2>{language === 'fr' ? '6. Cookies' : '6. Cookies'}</h2>
            <p>{language === 'fr' ? 'Nous utilisons des cookies pour améliorer la fonctionnalité du site. Vous pouvez contrôler l\'utilisation des cookies via les paramètres de votre navigateur.' : 'We use cookies to improve site functionality. You can control the use of cookies through your browser settings.'}</p>
            
            <h2>{language === 'fr' ? '7. Contact' : '7. Contact'}</h2>
            <p>{language === 'fr' ? 'Pour toute question relative à cette politique de confidentialité, veuillez nous contacter à' : 'For any questions regarding this privacy policy, please contact us at'} alloartisansupp@gmail.com.</p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PrivacyPage;