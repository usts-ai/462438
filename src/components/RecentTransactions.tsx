import React from 'react';
import { motion } from 'framer-motion';

const transactions = [
  {
    id: '#TRX-5289',
    amount: '145,90 €',
    client: 'Marie Dupont',
    status: 'Complétée',
    method: 'Carte bancaire',
    time: 'Il y a 5 min',
    statusColor: 'bg-green-100 text-green-800'
  },
  {
    id: '#TRX-5288',
    amount: '89,50 €',
    client: 'Thomas Laurent',
    status: 'Complétée',
    method: 'Espèces',
    time: 'Il y a 12 min',
    statusColor: 'bg-green-100 text-green-800'
  },
  {
    id: '#TRX-5287',
    amount: '210,75 €',
    client: 'Pierre Dubois',
    status: 'En attente',
    method: 'Chèque',
    time: 'Il y a 25 min',
    statusColor: 'bg-amber-100 text-amber-800'
  },
  {
    id: '#TRX-5286',
    amount: '45,20 €',
    client: 'Sophie Martin',
    status: 'Complétée',
    method: 'Carte bancaire',
    time: 'Il y a 38 min',
    statusColor: 'bg-green-100 text-green-800'
  },
  {
    id: '#TRX-5285',
    amount: '327,00 €',
    client: 'Jean Lefebvre',
    status: 'Annulée',
    method: 'Carte bancaire',
    time: 'Il y a 45 min',
    statusColor: 'bg-red-100 text-red-800'
  }
];

const RecentTransactions: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="bg-white p-5 rounded-xl shadow-sm border border-gray-50 col-span-2"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Transactions récentes</h2>
        <div className="flex items-center">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher..."
              className="text-sm border border-gray-200 rounded-lg py-2 pl-9 pr-4 focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-[#00AEEF]"
            />
            <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button className="ml-2 bg-[#002D62] hover:bg-[#00234D] text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtrer
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Méthode</th>
              <th className="px-4 py-3">Montant</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Heure</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((transaction, i) => (
              <motion.tr 
                key={transaction.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (i + 1) }}
                className="text-sm text-gray-800"
              >
                <td className="px-4 py-3 font-medium">{transaction.id}</td>
                <td className="px-4 py-3">{transaction.client}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    {transaction.method === 'Carte bancaire' && (
                      <svg className="h-4 w-4 mr-1 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    )}
                    {transaction.method === 'Espèces' && (
                      <svg className="h-4 w-4 mr-1 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    )}
                    {transaction.method === 'Chèque' && (
                      <svg className="h-4 w-4 mr-1 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    )}
                    {transaction.method}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{transaction.amount}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${transaction.statusColor}`}>
                    {transaction.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{transaction.time}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="text-gray-400 hover:text-[#00AEEF] transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-[#00AEEF] transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 flex justify-between items-center text-sm">
        <div className="text-gray-500">
          Affichage de 1 à 5 sur 247 transactions
        </div>
        <div className="flex space-x-1">
          <button className="px-3 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
            Précédent
          </button>
          <button className="px-3 py-1 rounded bg-[#002D62] text-white">1</button>
          <button className="px-3 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">2</button>
          <button className="px-3 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">3</button>
          <button className="px-3 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
            Suivant
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RecentTransactions;
