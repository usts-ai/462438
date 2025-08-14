import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import DashboardStats from '../components/DashboardStats';
import SalesChart from '../components/SalesChart';
import ComplianceStatus from '../components/ComplianceStatus';
import RecentTransactions from '../components/RecentTransactions';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="w-full md:ml-64 pt-24 px-4 md:px-8 pb-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <header className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-2">
                <p className="text-gray-500">
                  Bienvenue dans votre logiciel de caisse certifié NF525
                </p>
                <div className="mt-3 sm:mt-0 flex items-center space-x-3">
                  <button className="bg-white border border-gray-200 text-gray-700 rounded-lg px-4 py-2 text-sm font-medium flex items-center hover:bg-gray-50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    14 août 2025
                  </button>
                  <button className="bg-[#002D62] hover:bg-[#00234D] text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Nouvelle vente
                  </button>
                </div>
              </div>
            </header>
            
            <DashboardStats />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              <SalesChart />
              <ComplianceStatus />
            </div>
            
            <div className="mb-6">
              <RecentTransactions />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-white p-5 rounded-xl shadow-sm border border-gray-50"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Documents NF525</h2>
                  <button className="text-[#00AEEF] text-sm font-medium hover:underline">
                    Tout voir
                  </button>
                </div>
                
                <div className="space-y-3">
                  {['Rapport de certification', 'Guide de conformité', 'Procédures anti-fraude', 'Documentation technique'].map((doc, i) => (
                    <motion.div
                      key={doc}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                      className="flex items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                    >
                      <div className="p-2 rounded-lg bg-[#002D62] bg-opacity-10">
                        <svg className="h-5 w-5 text-[#002D62]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-gray-800">{doc}</p>
                        <p className="text-xs text-gray-500">PDF • Mis à jour le 05/08/2025</p>
                      </div>
                      <button className="ml-auto p-1 text-gray-400 hover:text-[#00AEEF] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="bg-white p-5 rounded-xl shadow-sm border border-gray-50"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Historique des audits</h2>
                  <button className="text-[#00AEEF] text-sm font-medium hover:underline">
                    Tout voir
                  </button>
                </div>
                
                <div className="relative">
                  <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-200"></div>
                  
                  {[
                    { date: '12 août 2025', title: 'Audit interne', status: 'Réussi' },
                    { date: '28 juillet 2025', title: 'Vérification de conformité', status: 'Réussi' },
                    { date: '15 juin 2025', title: 'Audit trimestriel', status: 'Attention requise' },
                    { date: '02 mai 2025', title: 'Mise à jour sécurité', status: 'Réussi' }
                  ].map((item, i) => (
                    <motion.div
                      key={item.date}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                      className="ml-4 pl-6 pb-5 relative"
                    >
                      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#00AEEF]"></div>
                      <p className="text-xs text-gray-500">{item.date}</p>
                      <p className="font-medium text-gray-800 mt-0.5">{item.title}</p>
                      <span className={`inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === 'Réussi' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="bg-gradient-to-br from-[#002D62] to-[#003C84] p-5 rounded-xl shadow-md text-white"
              >
                <div className="mb-4">
                  <h2 className="text-lg font-semibold">Certification NF525</h2>
                  <p className="text-blue-100 text-sm mt-1">
                    Votre logiciel est certifié conforme aux exigences légales
                  </p>
                </div>
                
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                    <svg className="h-10 w-10 text-[#002D62]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold text-xl">NF525</h3>
                    <p className="text-blue-100 text-sm">Certification valide jusqu'au 31/12/2026</p>
                  </div>
                </div>
                
                <ul className="space-y-2 mb-4">
                  {[
                    'Inaltérabilité des données',
                    'Sécurisation des transactions',
                    'Conservation des données',
                    'Clôture périodique'
                  ].map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 + (i * 0.1) }}
                      className="flex items-center"
                    >
                      <svg className="h-4 w-4 mr-2 text-green-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </motion.li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white text-[#002D62] font-medium py-2 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Télécharger le certificat
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
