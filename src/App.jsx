import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';
import HomePage from '@/pages/HomePage';
import SearchPage from '@/pages/SearchPage';
import ProfilePage from '@/pages/ProfilePage';
import DashboardPage from '@/pages/DashboardPage';
import AdminPage from '@/pages/AdminPage';
import OnboardingPage from '@/pages/OnboardingPage';
import MessagesPage from '@/pages/MessagesPage';
import SubscriptionPage from '@/pages/SubscriptionPage';
import ArtisanProfilePage from '@/pages/ArtisanProfilePage';
import VerificationPage from '@/pages/VerificationPage';
import AboutPage from '@/pages/AboutPage';
import FAQPage from '@/pages/FAQPage';
import ContactPage from '@/pages/ContactPage';
import TermsPage from '@/pages/TermsPage';
import PrivacyPage from '@/pages/PrivacyPage';
import CategoriesPage from '@/pages/CategoriesPage';
import CityPage from '@/pages/CityPage';
import NotFoundPage from '@/pages/NotFoundPage';
import RegisterPage from '@/pages/RegisterPage';
import LoginPage from '@/pages/LoginPage';
import AuthRedirect from '@/pages/AuthRedirect';
import ConfirmEmailPage from '@/pages/ConfirmEmailPage';
import PostProjectPage from '@/pages/PostProjectPage';
import ReviewsPage from '@/pages/ReviewsPage';
import ResetPassword from "@/pages/ResetPassword";


const SeoManager = () => {
  const { language } = useLanguage();
  const location = useLocation();
  const canonicalUrl = `https://alloartisan.ca${location.pathname}`;

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      <link rel="alternate" hrefLang="fr" href={`https://alloartisan.ca/fr${location.pathname}`} />
      <link rel="alternate" hrefLang="en" href={`https://alloartisan.ca/en${location.pathname}`} />
      <link rel="alternate" hrefLang="x-default" href={`https://alloartisan.ca/fr${location.pathname}`} />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
};

const AppContent = () => {
    return (
        <AuthProvider>
            <SeoManager />
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
              <div className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/auth-redirect" element={<AuthRedirect />} />
                  <Route path="/auth/confirm" element={<ConfirmEmailPage />} />
                  <Route path="/auth/reset-password" element={<ResetPassword />} />
                  <Route path="/post-project" element={<PostProjectPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/onboarding" element={<OnboardingPage />} />
                  <Route path="/verification" element={<VerificationPage />} />
                  <Route path="/messages" element={<MessagesPage />} />
                  <Route path="/subscription" element={<SubscriptionPage />} />
                  <Route path="/artisan/:id" element={<ArtisanProfilePage />} />
                  <Route path="/artisans/:city" element={<CityPage />} />
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/reviews" element={<ReviewsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </div>
              <Toaster />
            </div>
        </AuthProvider>
    )
}

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppContent />
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;