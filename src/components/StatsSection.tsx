import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { month: 'Jan', profit: 120, trades: 45 },
  { month: 'F?v', profit: 180, trades: 52 },
  { month: 'Mar', profit: 150, trades: 48 },
  { month: 'Avr', profit: 220, trades: 61 },
  { month: 'Mai', profit: 280, trades: 68 },
  { month: 'Jun', profit: 340, trades: 75 },
];

const learningData = [
  { module: 'Base', completion: 100 },
  { module: 'Interm?diaire', completion: 75 },
  { module: 'Avanc?', completion: 45 },
  { module: 'Expert', completion: 20 },
];

const StatsSection: React.FC = () => {
  const [activeUsers, setActiveUsers] = useState(0);
  const [completedCourses, setCompletedCourses] = useState(0);
  const [tradingVolume, setTradingVolume] = useState(0);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setActiveUsers((prev) => (prev < 12543 ? prev + 150 : 12543));
    }, 50);

    const interval2 = setInterval(() => {
      setCompletedCourses((prev) => (prev < 8962 ? prev + 100 : 8962));
    }, 50);

    const interval3 = setInterval(() => {
      setTradingVolume((prev) => (prev < 2450000 ? prev + 25000 : 2450000));
    }, 50);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Des R?sultats Impressionnants
          </h2>
          <p className="text-xl text-white/90">
            Rejoignez des milliers d&apos;apprenants qui ont transform? leur avenir
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { value: activeUsers, label: 'Utilisateurs Actifs', symbol: '+' },
            { value: completedCourses, label: 'Cours Compl?t?s', symbol: '+' },
            { value: `${(tradingVolume / 1000000).toFixed(1)}M`, label: 'Volume de Trading ($)', symbol: '' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center"
            >
              <motion.div
                className="text-5xl md:text-6xl font-bold text-white mb-2"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {stat.value}{stat.symbol}
              </motion.div>
              <div className="text-xl text-white/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-6 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Performance de Trading</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  }}
                />
                <Area type="monotone" dataKey="profit" stroke="#007BFF" fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-6 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Progression des Modules</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={learningData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="module" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey="completion" fill="#7B1FA2" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
