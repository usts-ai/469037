import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-[#1C1C1C] via-[#002D62] to-[#1C1C1C] text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4">FinanceLearn</h3>
            <p className="text-gray-300 text-sm">
              Votre plateforme de formation interactive pour ma?triser les march?s financiers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Formations</h4>
            <ul className="space-y-2 text-sm">
              {['Introduction aux march?s', 'Trading avanc?', 'Analyse technique', 'Gestion de risque'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }} className="cursor-pointer hover:text-[#40E0D0]">
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              {['Blog', 'Guides', 'FAQ', 'Support'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }} className="cursor-pointer hover:text-[#40E0D0]">
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {['??', '??', '??', '??'].map((icon, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-[#007BFF] rounded-full flex items-center justify-center cursor-pointer text-xl hover:bg-[#40E0D0] transition-colors"
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400"
        >
          <p>&copy; 2025 FinanceLearn. Tous droits r?serv?s. | Mentions l?gales | Politique de confidentialit?</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
