import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQPage = () => {
  const { language } = useLanguage();
  const pageTitle = language === 'fr' ? 'FAQ - Questions Fréquentes | AlloArtisan' : 'FAQ - Frequently Asked Questions | AlloArtisan';
  const pageDescription = language === 'fr' ? 'Trouvez les réponses à vos questions sur AlloArtisan. Coûts, sécurité, fonctionnement et plus.' : 'Find answers to your questions about AlloArtisan. Costs, security, how it works, and more.';
  
  const faqs_fr = [
    {
      question: "Comment ça marche ?",
      answer: "AlloArtisan connecte particuliers et artisans certifiés. Vous pouvez rechercher un service, publier une annonce, ou contacter un professionnel local."
    },
    {
      question: "Combien ça coûte ?",
      answer: "L’inscription est gratuite pour les clients. Les artisans souscrivent un abonnement pour accéder à toutes les fonctionnalités et annonces."
    },
    {
      question: "Sécurité & confiance",
      answer: "Tous nos artisans sont vérifiés (identité et licence professionnelle). Nous avons un système de badges de certification et de modération en place."
    },
    {
      question: "Paiements et facturation",
      answer: "Les paiements entre client et artisan se font hors plateforme. Les artisans gèrent leurs propres devis et factures."
    },
    {
      question: "Protection des données",
      answer: "Vos données sont stockées de manière sécurisée, chiffrées et jamais revendues. Nous sommes conformes avec la législation canadienne."
    },
    {
      question: "Support & contact",
      answer: "Notre équipe support est accessible 7j/7 à l'adresse : alloartisansupp@gmail.com"
    }
  ];

  const faqs_en = [
    {
      question: "How does it work?",
      answer: "AlloArtisan connects individuals with certified contractors. You can search for a service, post a job, or contact a local professional."
    },
    {
      question: "How much does it cost?",
      answer: "Registration is free for clients. Contractors subscribe to a plan to access all features and job postings."
    },
    {
      question: "Security & Trust",
      answer: "All our contractors are verified (identity and professional license). We have a certification badge and moderation system in place."
    },
    {
      question: "Payments & Billing",
      answer: "Payments between clients and contractors are handled off-platform. Contractors manage their own quotes and invoices."
    },
    {
      question: "Data Protection",
      answer: "Your data is stored securely, encrypted, and never sold. We comply with Canadian legislation."
    },
    {
      question: "Support & Contact",
      answer: "Our support team is available 7 days a week at: alloartisansupp@gmail.com"
    }
  ];

  const faqs = language === 'fr' ? faqs_fr : faqs_en;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-gray-50">
          <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                {language === 'fr' ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
              </h1>
              <p className="mt-4 text-xl text-gray-500">
                {language === 'fr' ? 'Vous avez des questions ? Nous avons les réponses.' : 'Got questions? We\'ve got answers.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default FAQPage;