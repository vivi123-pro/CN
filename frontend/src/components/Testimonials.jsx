import { motion } from 'motion/react';
import { FaQuoteLeft } from "react-icons/fa";

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Former Beginner Trader',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYyNzczMTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'I finally understand the market thanks to this academy. No fluff, just real trading knowledge that works.',
      initials: 'SJ',
    },
    {
      name: 'Michael Chen',
      role: 'Intermediate Trader',
      image: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbnxlbnwxfHx8fDE3NjI2Nzc0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'No fake signals, just real trading knowledge. The transparency and honesty is what sets this academy apart.',
      initials: 'MC',
    },
    {
      name: 'Blessing Okafor',
      role: 'Advanced Student',
      image: 'https://images.unsplash.com/photo-1561065533-316e3142d586?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjI2NzY0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'The structured approach and community support helped me become consistently profitable. Best investment I\'ve made.',
      initials: 'BO',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#0C2340]">
            What Students Are Saying
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real results from real traders who transformed their trading journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="h-full border-2 border-gray-200 hover:border-[#3DDC84] transition-all duration-300 hover:shadow-lg rounded-lg bg-white">
                <div className="p-6">
                  <FaQuoteLeft className="w-10 h-10 text-[#3DDC84] mb-4" />

                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-4 mt-6 pt-6 border-t border-gray-200">
                    <div className="w-12 h-12 border-2 border-[#3DDC84] rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
                      {testimonial.image ? (
                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[#0C2340] font-semibold">{testimonial.initials}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-[#0C2340]">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
