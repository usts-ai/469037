import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sophie Martin',
    role: 'Trader Ind?pendante',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    text: 'Gr?ce ? FinanceLearn, je suis pass?e de d?butante ? trader confirm?e en seulement 6 mois. Le simulateur est incroyable!',
    rating: 5,
  },
  {
    name: 'Thomas Dubois',
    role: 'Analyste Financier',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    text: 'Les modules de formation sont tr?s complets et la communaut? est hyper active. Je recommande ? 100%!',
    rating: 5,
  },
  {
    name: 'Marie Laurent',
    role: 'Investisseuse',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    text: 'Une plateforme exceptionnelle qui m&apos;a permis de comprendre les march?s financiers de mani?re ludique et efficace.',
    rating: 5,
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]">
            Ils Nous Font Confiance
          </h2>
          <p className="text-xl text-gray-600">
            D?couvrez les t?moignages de nos apprenants
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="flex items-center mb-6">
                <motion.img
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
                    className="text-yellow-500 text-2xl"
                  >
                    ?
                  </motion.span>
                ))}
              </div>

              <p className="text-gray-700 italic">&ldquo;{testimonial.text}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
