import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import PropertyCard from '../components/PropertyCard';
import Chart from '../components/Chart';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Biens gérés',
      value: '142',
      change: '+12%',
      icon: '🏠',
      color: '#4A90E2',
    },
    {
      title: 'Revenus mensuels',
      value: '125K€',
      change: '+8%',
      icon: '💰',
      color: '#355E3B',
    },
    {
      title: 'Taux d\'occupation',
      value: '94%',
      change: '+2%',
      icon: '📊',
      color: '#D2B48C',
    },
    {
      title: 'Impayés',
      value: '3',
      change: '-25%',
      icon: '⚠️',
      color: '#E2725B',
    },
  ];

  const properties = [
    {
      id: 1,
      title: 'Appartement T3 - Centre-ville',
      address: '15 Rue de la République, 75001 Paris',
      rent: 1200,
      status: 'occupé' as const,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    },
    {
      id: 2,
      title: 'Maison avec jardin',
      address: '42 Avenue des Champs, 69000 Lyon',
      rent: 1800,
      status: 'libre' as const,
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    },
    {
      id: 3,
      title: 'Studio moderne',
      address: '8 Place Bellecour, 69002 Lyon',
      rent: 750,
      status: 'en attente' as const,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    },
    {
      id: 4,
      title: 'Appartement T4 - Vue mer',
      address: '23 Promenade des Anglais, 06000 Nice',
      rent: 2200,
      status: 'occupé' as const,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    },
  ];

  const revenueData = [45000, 52000, 48000, 61000, 58000, 65000, 62000];
  const revenueLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'];

  const occupancyData = [85, 88, 90, 92, 91, 94, 94];
  const occupancyLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#355E3B] mb-4">
              Tableau de bord
            </h1>
            <p className="text-gray-600 text-lg">
              Bienvenue, Jean Dupont. Voici un aperçu de votre activité immobilière.
            </p>
          </motion.div>

          <section id="dashboard" className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <StatCard key={stat.title} {...stat} delay={index * 0.1} />
              ))}
            </div>
          </section>

          <section id="analytics" className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Chart
                data={revenueData}
                labels={revenueLabels}
                title="Revenus mensuels (€)"
                color="#4A90E2"
                delay={0.2}
              />
              <Chart
                data={occupancyData}
                labels={occupancyLabels}
                title="Taux d'occupation (%)"
                color="#355E3B"
                delay={0.3}
              />
            </div>
          </section>

          <section id="properties" className="mb-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6 flex items-center justify-between"
            >
              <h2 className="text-3xl font-bold text-[#355E3B]">Mes biens immobiliers</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-[#4A90E2] text-white rounded-lg font-medium hover:bg-[#3a7bc8] transition-colors"
              >
                + Ajouter un bien
              </motion.button>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {properties.map((property, index) => (
                <PropertyCard key={property.id} {...property} delay={index * 0.1} />
              ))}
            </div>
          </section>

          <section id="payments" className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-3xl font-bold text-[#355E3B] mb-6">Derniers paiements</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">Locataire</th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">Bien</th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">Montant</th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">Date</th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        tenant: 'Marie Martin',
                        property: 'Appartement T3 - Centre-ville',
                        amount: 1200,
                        date: '15/01/2024',
                        status: 'Payé',
                      },
                      {
                        tenant: 'Pierre Dubois',
                        property: 'Appartement T4 - Vue mer',
                        amount: 2200,
                        date: '10/01/2024',
                        status: 'Payé',
                      },
                      {
                        tenant: 'Sophie Bernard',
                        property: 'Studio moderne',
                        amount: 750,
                        date: '08/01/2024',
                        status: 'En attente',
                      },
                    ].map((payment, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4 font-medium">{payment.tenant}</td>
                        <td className="py-4 px-4 text-gray-600">{payment.property}</td>
                        <td className="py-4 px-4 font-semibold text-[#4A90E2]">
                          {payment.amount} €
                        </td>
                        <td className="py-4 px-4 text-gray-600">{payment.date}</td>
                        <td className="py-4 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              payment.status === 'Payé'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {payment.status}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </section>

          <section className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] rounded-xl shadow-lg p-8 text-white"
            >
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h3 className="text-3xl font-bold mb-4">
                    Estimation IA de vos loyers
                  </h3>
                  <p className="text-white/90 text-lg mb-4">
                    Utilisez notre intelligence artificielle pour estimer le loyer optimal de vos biens immobiliers.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-white text-[#4A90E2] rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Essayer maintenant
                  </motion.button>
                </div>
                <motion.div
                  className="text-8xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                >
                  🤖
                </motion.div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
