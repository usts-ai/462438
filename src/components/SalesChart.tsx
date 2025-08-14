import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { motion } from 'framer-motion';

Chart.register(...registerables);

const SalesChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      
      if (ctx) {
        // Détruire le graphique existant s'il existe
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        // Créer un nouveau graphique
        chartInstance.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jui', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
            datasets: [
              {
                label: 'Transactions 2024',
                data: [850, 920, 1100, 1050, 1290, 1380, 1320, 1450, 1520, 1650, 1780, 1950],
                borderColor: '#00AEEF',
                backgroundColor: 'rgba(0, 174, 239, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#00AEEF',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
              },
              {
                label: 'Transactions 2023',
                data: [750, 820, 930, 970, 1150, 1250, 1180, 1300, 1380, 1480, 1600, 1750],
                borderColor: 'rgba(0, 45, 98, 0.5)',
                backgroundColor: 'rgba(0, 45, 98, 0.05)',
                borderWidth: 2,
                borderDash: [5, 5],
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: 'rgba(0, 45, 98, 0.5)',
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 5
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
                align: 'end',
                labels: {
                  boxWidth: 10,
                  usePointStyle: true,
                  pointStyle: 'circle',
                  padding: 20,
                  font: {
                    family: "'Inter', sans-serif",
                    size: 12
                  }
                }
              },
              tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#333',
                bodyColor: '#666',
                bodyFont: {
                  family: "'Inter', sans-serif",
                  size: 12
                },
                titleFont: {
                  family: "'Inter', sans-serif",
                  size: 14,
                  weight: 'bold'
                },
                padding: 12,
                boxWidth: 10,
                usePointStyle: true,
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1,
                boxPadding: 5,
                callbacks: {
                  label: function(context) {
                    return context.dataset.label + ': ' + context.raw + ' transactions';
                  }
                }
              }
            },
            scales: {
              x: {
                grid: {
                  display: false,
                  drawBorder: false
                },
                ticks: {
                  font: {
                    family: "'Inter', sans-serif",
                    size: 12
                  },
                  color: '#6B7280'
                }
              },
              y: {
                beginAtZero: true,
                grid: {
                  color: 'rgba(0, 0, 0, 0.05)',
                  drawBorder: false
                },
                ticks: {
                  font: {
                    family: "'Inter', sans-serif",
                    size: 12
                  },
                  color: '#6B7280',
                  callback: function(value) {
                    return value.toLocaleString('fr-FR');
                  }
                }
              }
            },
            interaction: {
              mode: 'index',
              intersect: false
            },
            hover: {
              mode: 'nearest',
              intersect: true
            }
          }
        });
      }
    }

    // Nettoyage lors du démontage du composant
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-sm border border-gray-50 col-span-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Évolution des transactions</h2>
        <div className="flex space-x-2">
          <button className="text-gray-400 hover:text-[#00AEEF] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 12a1 1 0 102 0V6.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L5 6.414V12zM15 8a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z" />
            </svg>
          </button>
          <button className="text-gray-400 hover:text-[#00AEEF] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="h-80">
        <canvas ref={chartRef}></canvas>
      </div>
      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <span className="inline-block w-3 h-3 rounded-full bg-[#00AEEF] mr-2"></span>
          <span>Transactions 2024: <strong>12 459</strong></span>
        </div>
        <div className="flex items-center">
          <span className="inline-block w-3 h-3 rounded-full bg-[#002D62] opacity-50 mr-2"></span>
          <span>Transactions 2023: <strong>11 208</strong></span>
        </div>
        <div className="flex items-center text-green-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span><strong>+11.2%</strong> vs année précédente</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SalesChart;
