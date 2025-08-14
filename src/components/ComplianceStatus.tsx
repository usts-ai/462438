import React from 'react';
import { motion } from 'framer-motion';

const complianceItems = [
  { 
    title: 'Inaltérabilité',
    status: 'Conforme',
    description: 'Toutes les données sont sécurisées et inaltérables',
    icon: 'lock',
    color: 'text-green-500',
    bgColor: 'bg-green-50'
  },
  { 
    title: 'Sécurisation',
    status: 'Conforme',
    description: 'Accès contrôlés et données chiffrées',
    icon: 'shield',
    color: 'text-green-500',
    bgColor: 'bg-green-50'
  },
  { 
    title: 'Conservation',
    status: 'Conforme',
    description: 'Archivage sécurisé pour 6 ans conforme à la loi',
    icon: 'archive',
    color: 'text-green-500',
    bgColor: 'bg-green-50'
  },
  { 
    title: 'Clôture',
    status: 'Attention',
    description: 'Mise à jour requise dans 5 jours',
    icon: 'alert-circle',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50'
  }
];

const ComplianceStatus: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="bg-white p-5 rounded-xl shadow-sm border border-gray-50"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Statut de conformité NF525</h2>
        <motion.div 
          className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
          Certifié
        </motion.div>
      </div>

      <div className="space-y-3">
        {complianceItems.map((item, i) => (
          <motion.div 
            key={item.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="flex items-start p-3 rounded-lg border border-gray-100"
          >
            <div className={`p-2 rounded-lg ${item.bgColor}`}>
              {item.icon === 'lock' && (
                <svg className={`h-5 w-5 ${item.color}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              )}
              {item.icon === 'shield' && (
                <svg className={`h-5 w-5 ${item.color}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )}
              {item.icon === 'archive' && (
                <svg className={`h-5 w-5 ${item.color}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              )}
              {item.icon === 'alert-circle' && (
                <svg className={`h-5 w-5 ${item.color}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <div className="flex items-center">
                <h3 className="font-medium text-gray-800">{item.title}</h3>
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  item.status === 'Conforme' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 w-full bg-[#002D62] hover:bg-[#00234D] text-white rounded-lg py-2.5 font-medium transition-colors flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        Générer rapport de conformité
      </motion.button>
    </motion.div>
  );
};

export default ComplianceStatus;
