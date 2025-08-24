import React from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, BarChart, FileText, Settings } from 'lucide-react';
import AdminStats from '@/components/admin/AdminStats';
import UserManagement from '@/components/admin/UserManagement';
import VerificationManagement from '@/components/admin/VerificationManagement';
import AnalyticsManagement from '@/components/admin/AnalyticsManagement';
import ReportManagement from '@/components/admin/ReportManagement';
import SettingsManagement from '@/components/admin/SettingsManagement';
import CategoryManagement from '@/components/admin/CategoryManagement';
import { useLanguage } from '@/contexts/LanguageContext';

const AdminPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (user?.user_metadata?.user_type !== 'admin') {
    navigate('/');
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Panneau d'administration | AlloArtisan</title>
        <meta name="description" content="Gestion de la plateforme AlloArtisan" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Panneau d'administration
              </h1>
              <p className="text-gray-600">
                Gérez les utilisateurs, les vérifications et les paramètres de la plateforme.
              </p>
            </div>

            <AdminStats />

            <Tabs defaultValue="verifications" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
                <TabsTrigger value="verifications"><Shield className="w-4 h-4 mr-2" />Vérifications</TabsTrigger>
                <TabsTrigger value="users"><Users className="w-4 h-4 mr-2" />Utilisateurs</TabsTrigger>
                <TabsTrigger value="categories"><Users className="w-4 h-4 mr-2" />{t('categoryManagement')}</TabsTrigger>
                <TabsTrigger value="analytics"><BarChart className="w-4 h-4 mr-2" />Analytiques</TabsTrigger>
                <TabsTrigger value="reports"><FileText className="w-4 h-4 mr-2" />Rapports</TabsTrigger>
                <TabsTrigger value="settings"><Settings className="w-4 h-4 mr-2" />Paramètres</TabsTrigger>
              </TabsList>
              <TabsContent value="verifications">
                <VerificationManagement />
              </TabsContent>
              <TabsContent value="users">
                <UserManagement />
              </TabsContent>
              <TabsContent value="categories">
                <CategoryManagement />
              </TabsContent>
              <TabsContent value="analytics">
                <AnalyticsManagement />
              </TabsContent>
              <TabsContent value="reports">
                <ReportManagement />
              </TabsContent>
              <TabsContent value="settings">
                <SettingsManagement />
              </TabsContent>
            </Tabs>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AdminPage;