import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Award, Users, HeartHandshake as Handshake } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

const AboutPage = () => {
  const { language } = useLanguage();
  const pageTitle = language === 'fr' ? 'À propos de nous | AlloArtisan' : 'About Us | AlloArtisan';
  const pageDescription = language === 'fr' ? 'Découvrez l\'histoire et la mission d\'AlloArtisan, la plateforme qui connecte artisans et clients au Québec.' : 'Discover the story and mission of AlloArtisan, the platform connecting contractors and clients in Quebec.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <div className="bg-white">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  {language === 'fr' ? 'À propos d\'AlloArtisan' : 'About AlloArtisan'}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                  {language === 'fr' ? 'Nous croyons en la force de la solidarité locale.' : 'We believe in the power of local solidarity.'}
                </p>
              </motion.div>
            </div>
          </div>
          <div className="py-16 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">{language === 'fr' ? 'Notre histoire' : 'Our Story'}</h2>
                <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
                  {language === 'fr' ? 'Bâtir des liens de confiance' : 'Building Bonds of Trust'}
                </p>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                  {language === 'fr' ? 'Fondée à Montréal en 2024, AlloArtisan est née du constat que nos meilleurs alliés sont parfois nos voisins ou des professionnels tout proches. Aujourd’hui, notre plateforme aide des communautés à travers tout le Québec à trouver un artisan fiable ou échanger un service local en toute confiance.' : 'Founded in Montreal in 2024, AlloArtisan was born from the observation that our best allies are sometimes our neighbors or nearby professionals. Today, our platform helps communities across Quebec find a reliable contractor or exchange a local service with confidence.'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-3 lg:gap-8">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900">{language === 'fr' ? 'Notre mission' : 'Our Mission'}</h2>
                <p className="mt-4 text-lg text-gray-500">{language === 'fr' ? 'Bâtir une province plus unie et humaine ! Nous mettons en valeur l’entraide, la qualité, le professionnalisme et la sécurité au profit de chaque quartier et de l’économie locale.' : 'To build a more united and humane province! We promote mutual aid, quality, professionalism, and safety for the benefit of every neighborhood and the local economy.'}</p>
              </div>
              <div className="mt-12 lg:mt-0 lg:col-span-2">
                <dl className="space-y-10 sm:space-y-0 sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:grid-flow-col sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
                  <div className="flex">
                    <Award className="flex-shrink-0 h-6 w-6 text-blue-600" aria-hidden="true" />
                    <div className="ml-3">
                      <dt className="text-lg leading-6 font-medium text-gray-900">{language === 'fr' ? 'Qualité' : 'Quality'}</dt>
                      <dd className="mt-2 text-base text-gray-500">{language === 'fr' ? 'Nous ne listons que des artisans vérifiés pour garantir des services de haute qualité.' : 'We only list verified contractors to ensure high-quality services.'}</dd>
                    </div>
                  </div>
                  <div className="flex">
                    <Handshake className="flex-shrink-0 h-6 w-6 text-blue-600" aria-hidden="true" />
                    <div className="ml-3">
                      <dt className="text-lg leading-6 font-medium text-gray-900">{language === 'fr' ? 'Confiance' : 'Trust'}</dt>
                      <dd className="mt-2 text-base text-gray-500">{language === 'fr' ? 'Un système de vérification et d\'avis transparents pour bâtir la confiance.' : 'A transparent verification and review system to build trust.'}</dd>
                    </div>
                  </div>
                  <div className="flex">
                    <Users className="flex-shrink-0 h-6 w-6 text-blue-600" aria-hidden="true" />
                    <div className="ml-3">
                      <dt className="text-lg leading-6 font-medium text-gray-900">{language === 'fr' ? 'Communauté' : 'Community'}</dt>
                      <dd className="mt-2 text-base text-gray-500">{language === 'fr' ? 'Nous renforçons les économies locales en connectant les voisins et les entreprises locales.' : 'We strengthen local economies by connecting neighbors and local businesses.'}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;