import React from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import ArtisanDashboard from '@/components/dashboard/ArtisanDashboard';
import ClientDashboard from '@/components/dashboard/ClientDashboard';

const DashboardPage = () => {
  const { user } = useAuth();
  
  const userType = user?.user_metadata?.user_type;
  const userFirstName = user?.user_metadata?.first_name;

  return (
    <>
      <Helmet>
        <title>Tableau de bord | AlloArtisan</title>
        <meta name="description" content="Gérez votre activité sur AlloArtisan - Messages, projets, statistiques et plus" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Bonjour {userFirstName} !
              </h1>
              <p className="text-gray-600">
                {userType === 'artisan' 
                  ? 'Voici un aperçu de votre activité professionnelle'
                  : 'Gérez vos projets et trouvez les meilleurs artisans'
                }
              </p>
            </div>

            {userType === 'artisan' ? <ArtisanDashboard /> : <ClientDashboard />}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DashboardPage;