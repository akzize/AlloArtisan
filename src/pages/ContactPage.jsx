import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactPage = () => {
    const { toast } = useToast();
    const { language } = useLanguage();
    const pageTitle = language === 'fr' ? 'Contactez-nous | AlloArtisan' : 'Contact Us | AlloArtisan';
    const pageDescription = language === 'fr' ? 'Contactez l\'équipe d\'AlloArtisan pour toute question ou support.' : 'Contact the AlloArtisan team for any questions or support.';

    const handleSubmit = (e) => {
        e.preventDefault();
        toast({
            title: language === 'fr' ? "Message envoyé !" : "Message sent!",
            description: language === 'fr' ? "Merci pour votre message. Nous vous répondrons bientôt." : "Thank you for your message. We will get back to you soon.",
        });
        e.target.reset();
    };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-white">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                {language === 'fr' ? 'Contactez-nous' : 'Contact Us'}
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                {language === 'fr' ? 'Une question ? Une suggestion ? N\'hésitez pas à nous écrire.' : 'A question? A suggestion? Feel free to write to us.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="sr-only">{language === 'fr' ? 'Nom' : 'Name'}</label>
                    <Input id="name" type="text" placeholder={language === 'fr' ? 'Votre nom' : 'Your Name'} required />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <Input id="email" type="email" placeholder={language === 'fr' ? 'Votre email' : 'Your Email'} required />
                  </div>
                  <div>
                    <label htmlFor="subject" className="sr-only">{language === 'fr' ? 'Sujet' : 'Subject'}</label>
                    <Input id="subject" type="text" placeholder={language === 'fr' ? 'Sujet' : 'Subject'} required />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">{language === 'fr' ? 'Message' : 'Message'}</label>
                    <Textarea id="message" placeholder={language === 'fr' ? 'Votre message' : 'Your Message'} rows={6} required />
                  </div>
                  <div>
                    <Button type="submit" className="w-full btn-gradient">
                      <Send className="w-4 h-4 mr-2" />
                      {language === 'fr' ? 'Envoyer le message' : 'Send Message'}
                    </Button>
                  </div>
                </form>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                      <Mail className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Email</h3>
                    <p className="mt-1 text-base text-gray-500">
                      alloartisansupp@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                      <Phone className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">{language === 'fr' ? 'Téléphone' : 'Phone'}</h3>
                    <p className="mt-1 text-base text-gray-500">
                      1-800-ARTISAN
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                      <MapPin className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">{language === 'fr' ? 'Adresse' : 'Address'}</h3>
                    <p className="mt-1 text-base text-gray-500">
                      123 Rue de la Rénovation, Montréal, QC
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;