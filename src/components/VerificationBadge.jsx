import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, ShieldAlert, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const VerificationBadge = ({ status, className }) => {
  const { t } = useLanguage();

  const statusConfig = {
    verified: {
      label: t('verified'),
      icon: <ShieldCheck className="w-3.5 h-3.5 mr-1" />,
      className: 'bg-green-100 text-green-800 border-green-200',
    },
    identity_verified: {
      label: t('identityVerified'),
      icon: <ShieldAlert className="w-3.5 h-3.5 mr-1" />,
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    },
    not_verified: {
      label: t('notVerified'),
      icon: <Shield className="w-3.5 h-3.5 mr-1" />,
      className: 'bg-gray-100 text-gray-700 border-gray-200',
    },
  };

  const config = statusConfig[status] || statusConfig.not_verified;

  return (
    <Badge className={`${config.className} ${className}`}>
      {config.icon}
      {config.label}
    </Badge>
  );
};

export default VerificationBadge;