import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    search: 'Rechercher',
    profile: 'Profil',
    dashboard: 'Tableau de bord',
    messages: 'Messages',
    subscription: 'Abonnement',
    login: 'Connexion',
    register: 'Inscription',
    logout: 'Déconnexion',
    previous: 'Précédent',
    previousPage: 'Page précédente',
    openMenu: 'Ouvrir le menu',
    
    // Hero Section
    heroTitle: 'Trouvez l\'artisan parfait pour vos projets au Québec',
    heroSubtitle: 'La plateforme N°1 pour connecter avec des artisans qualifiés et certifiés dans toute la province',
    heroSearchPlaceholder: 'Rechercher un artisan ou un service...',
    searchButton: 'Rechercher',
    
    // Features
    featuresTitle: 'Pourquoi choisir AlloArtisan ?',
    feature1Title: 'Artisans Certifiés',
    feature1Desc: 'Tous nos artisans sont vérifiés et certifiés pour garantir la qualité',
    feature2Title: 'Recherche Avancée',
    feature2Desc: 'Trouvez facilement l\'artisan parfait par spécialité et localisation',
    feature3Title: 'Messagerie Sécurisée',
    feature3Desc: 'Communiquez directement avec les artisans via notre plateforme',
    
    // Categories
    categoriesTitle: 'Nos Spécialités',
    allCategories: 'Toutes les catégories',
    
    // CTA
    ctaTitle: 'Prêt à démarrer votre projet ?',
    ctaSubtitle: 'Rejoignez des milliers de clients satisfaits',
    getStarted: 'Commencer maintenant',
    
    // Forms & Filters
    email: 'Email',
    password: 'Mot de passe',
    firstName: 'Prénom',
    lastName: 'Nom',
    fullName: 'Nom complet',
    phone: 'Téléphone',
    city: 'Ville',
    allCities: 'Toutes les villes',
    specialty: 'Spécialité',
    allSpecialties: 'Toutes les spécialités',
    availability: 'Disponibilité',
    allAvailabilities: 'Toutes disponibilités',
    availableThisWeek: 'Disponible cette semaine',
    availableNextWeek: 'Disponible la semaine prochaine',
    availableIn2Weeks: 'Disponible dans 2 semaines',
    sortBy: 'Trier par',
    bestRating: 'Meilleure note',
    mostReviews: 'Plus d\'avis',
    nameAZ: 'Nom A-Z',
    description: 'Description',
    save: 'Enregistrer',
    cancel: 'Annuler',
    
    // User Types
    client: 'Client',
    artisan: 'Artisan',
    chooseUserType: 'Choisissez votre type de compte',
    
    // Subscription
    subscriptionTitle: 'Abonnements Premium',
    basicPlan: 'Plan Basique',
    premiumPlan: 'Plan Premium',
    proPlan: 'Plan Professionnel',
    monthly: 'Mensuel',
    yearly: 'Annuel',

    // Verification
    verified: 'Vérifié',
    identityVerified: 'Identité vérifiée',
    notVerified: 'Non vérifié',
    verification: 'Vérification',
    verificationStatus: 'Statut de vérification',
    allStatuses: 'Tous les statuts',
    identityDocument: "Pièce d'identité officielle",
    professionalLicense: 'Licence professionnelle',
    uploadIdentityDocument: 'Téléchargez votre pièce d\'identité (PDF, JPG, PNG)',
    uploadLicenseDocument: 'Téléchargez votre licence (optionnel)',
    fileUploadSuccess: 'Fichier téléchargé avec succès !',
    fileUploadError: 'Erreur lors du téléchargement du fichier.',
    
    // Common
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    notImplemented: '🚧 Cette fonctionnalité n\'est pas encore implémentée—mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀',
    logoutSuccess: 'Déconnexion réussie',
    mustBeLoggedIn: 'Vous devez être connecté pour accéder à cette page',
    changeLanguage: 'Changer de langue',
    userAvatar: 'Avatar de l\'utilisateur',

    // Footer
    footerSlogan: 'La référence locale pour trouver un professionnel de confiance au Québec.',
    footerQuickLinks: 'Liens rapides',
    footerAbout: 'À propos',
    footerFAQ: 'FAQ',
    footerContact: 'Contact',
    footerLegal: 'Légal',
    footerTerms: 'Conditions générales',
    footerPrivacy: 'Confidentialité',
    language: 'Langue',
    languageSelector: 'Sélecteur de langue',
    footerRights: 'Tous droits réservés.',

    // Admin
    categoryManagement: 'Gestion des catégories',
    addCategory: 'Ajouter une catégorie',

    // Validation
    requiredField: 'Ce champ est requis',
    invalidEmail: 'Adresse email invalide',
    passwordMinLength: 'Le mot de passe doit contenir au moins 8 caractères',
    passwordPattern: 'Doit contenir une majuscule, une minuscule, un chiffre et un symbole',
    phonePattern: 'Numéro de téléphone invalide',
    cityRequired: 'Veuillez sélectionner une ville',
    userTypeRequired: 'Veuillez sélectionner un type de compte',
    loginSuccess: 'Connexion réussie !',
    signupSuccess: 'Inscription réussie ! Veuillez vérifier vos e-mails pour confirmer votre compte.',
    signupSuccessNoEmail: 'Inscription réussie ! Vous êtes maintenant connecté.',
    signupError: 'Une erreur est survenue lors de l\'inscription',
    loginError: 'Une erreur est survenue lors de la connexion',
    noAccount: 'Pas de compte ? S\'inscrire',
    hasAccount: 'Déjà un compte ? Se connecter',
    termsAccept: 'J\'accepte les',
    terms: 'Conditions',
    privacy: 'Politique de confidentialité',
    createAccount: 'Créer mon compte',
  },
  en: {
    // Navigation
    home: 'Home',
    search: 'Search',
    profile: 'Profile',
    dashboard: 'Dashboard',
    messages: 'Messages',
    subscription: 'Subscription',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    previous: 'Previous',
    previousPage: 'Previous page',
    openMenu: 'Open menu',
    
    // Hero Section
    heroTitle: 'Find the perfect artisan for your projects in Quebec',
    heroSubtitle: 'The #1 platform to connect with qualified and certified contractors across the province',
    heroSearchPlaceholder: 'Search for an artisan or service...',
    searchButton: 'Search',
    
    // Features
    featuresTitle: 'Why choose AlloArtisan?',
    feature1Title: 'Certified Artisans',
    feature1Desc: 'All our artisans are verified and certified to guarantee quality',
    feature2Title: 'Advanced Search',
    feature2Desc: 'Easily find the perfect artisan by specialty and location',
    feature3Title: 'Secure Messaging',
    feature3Desc: 'Communicate directly with artisans through our platform',
    
    // Categories
    categoriesTitle: 'Our Specialties',
    allCategories: 'All Categories',
    
    // CTA
    ctaTitle: 'Ready to start your project?',
    ctaSubtitle: 'Join thousands of satisfied customers',
    getStarted: 'Get Started Now',
    
    // Forms & Filters
    email: 'Email',
    password: 'Password',
    firstName: 'First Name',
    lastName: 'Last Name',
    fullName: 'Full Name',
    phone: 'Phone',
    city: 'City',
    allCities: 'All cities',
    specialty: 'Specialty',
    allSpecialties: 'All specialties',
    availability: 'Availability',
    allAvailabilities: 'All availabilities',
    availableThisWeek: 'Available this week',
    availableNextWeek: 'Available next week',
    availableIn2Weeks: 'Available in 2 weeks',
    sortBy: 'Sort by',
    bestRating: 'Best rating',
    mostReviews: 'Most reviews',
    nameAZ: 'Name A-Z',
    description: 'Description',
    save: 'Save',
    cancel: 'Cancel',
    
    // User Types
    client: 'Client',
    artisan: 'Artisan',
    chooseUserType: 'Choose your account type',
    
    // Subscription
    subscriptionTitle: 'Premium Subscriptions',
    basicPlan: 'Basic Plan',
    premiumPlan: 'Premium Plan',
    proPlan: 'Professional Plan',
    monthly: 'Monthly',
    yearly: 'Yearly',
    
    // Verification
    verified: 'Verified',
    identityVerified: 'Identity Verified',
    notVerified: 'Not Verified',
    verification: 'Verification',
    verificationStatus: 'Verification status',
    allStatuses: 'All statuses',
    identityDocument: 'Official ID Document',
    professionalLicense: 'Professional License',
    uploadIdentityDocument: 'Upload your ID (PDF, JPG, PNG)',
    uploadLicenseDocument: 'Upload your license (optional)',
    fileUploadSuccess: 'File uploaded successfully!',
    fileUploadError: 'Error uploading file.',

    // Common
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    notImplemented: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
    logoutSuccess: 'Logout successful',
    mustBeLoggedIn: 'You must be logged in to access this page',
    changeLanguage: 'Change language',
    userAvatar: 'User avatar',

    // Footer
    footerSlogan: 'The local reference for finding a trusted professional in Quebec.',
    footerQuickLinks: 'Quick Links',
    footerAbout: 'About',
    footerFAQ: 'FAQ',
    footerContact: 'Contact',
    footerLegal: 'Legal',
    footerTerms: 'Terms & Conditions',
    footerPrivacy: 'Privacy Policy',
    language: 'Language',
    languageSelector: 'Language selector',
    footerRights: 'All rights reserved.',

    // Admin
    categoryManagement: 'Category Management',
    addCategory: 'Add Category',

    // Validation
    requiredField: 'This field is required',
    invalidEmail: 'Invalid email address',
    passwordMinLength: 'Password must be at least 8 characters long',
    passwordPattern: 'Must contain an uppercase, a lowercase, a number and a symbol',
    phonePattern: 'Invalid phone number',
    cityRequired: 'Please select a city',
    userTypeRequired: 'Please select an account type',
    loginSuccess: 'Login successful!',
    signupSuccess: 'Signup successful! Please check your email to confirm your account.',
    signupSuccessNoEmail: 'Signup successful! You are now logged in.',
    signupError: 'An error occurred during signup',
    loginError: 'An error occurred during login',
    noAccount: 'No account? Sign up',
    hasAccount: 'Already have an account? Log in',
    termsAccept: 'I accept the',
    terms: 'Terms',
    privacy: 'Privacy Policy',
    createAccount: 'Create my account',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('alloartisan-language');
    if (savedLanguage && (savedLanguage === 'fr' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('alloartisan-language', newLanguage);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};