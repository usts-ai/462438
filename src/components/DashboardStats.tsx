import React from 'react';
import { motion } from 'framer-motion';

const statItems = [
  {
    title: 'Total transactions',
    value: '12 459',
    change: '+12.5%',
    positive: true,
    icon: 'trending-up',
    color: 'bg-blue-50'
  },
  {
    title: 'Chiffre d\'affaires',
    value: '21 879 €',
    change: '+8.2%',
    positive: true,
    icon: 'dollar-sign',
    color: 'bg-green-50'
  },
  {
    title: 'Tickets journaliers',
    value: '342',
    change: '-3.1%',
    positive: false,
    icon: 'file-text',
    color: 'bg-yellow-50'
  },
  {
    title: 'Logs certifiés',
    value: '100%',
    change: 'NF525',
    positive: true,
    icon: 'shield',
    color: 'bg-purple-50'
  }
];

const DashboardStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statItems.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * i, duration: 0.5 }}
          whileHover={{ scale: 1.02, boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.05)" }}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-50"
        >
          <div className="flex items-center">
            <div className={`${item.color} p-3 rounded-lg`}>
              {item.icon === 'trending-up' && (
                <svg className="h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              )}
              {item.icon === 'dollar-sign' && (
                <svg className="h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              {item.icon === 'file-text' && (
                <svg className="h-6 w-6 text-yellow-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
              {item.icon === 'shield' && (
                <svg className="h-6 w-6 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )}
            </div>
            <div className="ml-4">
              <h3 className="text-gray-500 text-sm font-medium">{item.title}</h3>
              <div className="flex items-baseline">
                <p className="text-2xl font-semibold text-gray-900 mr-2">{item.value}</p>
                <span className={`text-xs font-medium ${item.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {item.change}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardStats;
