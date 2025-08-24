
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Wrench } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('artisan_categories')
        .select('*')
        .order('name_fr', { ascending: true });
      
      if (error) {
        console.error('Error fetching categories:', error);
      } else {
        setCategories(data);
      }
      setLoading(false);
    };
    fetchCategories();
  }, []);

  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName] || Wrench;
    return <IconComponent className="w-8 h-8 text-white" />;
  };

  const pageTitle = language === 'fr' ? 'Catégories d\'artisans au Québec | AlloArtisan' : 'Contractor Categories in Quebec | AlloArtisan';
  const pageDescription = language === 'fr' 
    ? `Découvrez toutes les catégories de métiers sur AlloArtisan: ${categories.map(c => c.name_fr).join(', ')} et plus.`
    : `Discover all trade categories on AlloArtisan: ${categories.map(c => c.name_en).join(', ')} and more.`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-gray-50">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                {t('allCategories')}
              </h1>
              <p className="mt-4 text-xl text-gray-500">
                Trouvez le spécialiste qu'il vous faut pour votre projet.
              </p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Card 
                      className="card-hover cursor-pointer group h-full" 
                      onClick={() => navigate(`/search?category=${encodeURIComponent(category.name_fr)}`)}
                      aria-label={`Voir les artisans de la catégorie ${language === 'fr' ? category.name_fr : category.name_en}`}
                    >
                      <CardContent className="p-6 text-center flex flex-col items-center justify-center h-full">
                        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                          {getIcon(category.icon_name)}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {language === 'fr' ? category.name_fr : category.name_en}
                        </h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CategoriesPage;
