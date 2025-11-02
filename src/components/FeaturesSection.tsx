import React from 'react';
import { motion } from 'framer-motion';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: '??',
    title: 'Modules de Formation',
    description: 'Cours interactifs avec vid?os, quiz et fiches synth?tiques pour un apprentissage progressif',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: '??',
    title: 'Simulateur de Trading',
    description: 'Tradez en conditions r?elles avec des donn?es de march? en diff?r? sans risque financier',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: '??',
    title: 'Gamification',
    description: 'Badges, classements et d?fis pour rendre l&apos;apprentissage amusant et motivant',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: '??',
    title: 'Communaut?',
    description: 'Forums de discussion, mentorat et partage de strat?gies avec d&apos;autres apprenants',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: '??',
    title: 'Suivi de Progression',
    description: 'Tableau de bord personnalis? avec statistiques d?taill?es et recommandations',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: '??',
    title: 'S?curis?',
    description: 'Authentification OAuth et protection des donn?es pour une exp?rience s?curis?e',
    color: 'from-indigo-500 to-blue-500',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]">
            Une Plateforme Compl?te
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour devenir un expert des march?s financiers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center text-3xl mb-6 mx-auto`}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
