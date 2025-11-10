import { motion } from 'motion/react';
import { Button } from './ui/button';
import { FaArrowRight } from "react-icons/fa6";

export function FinalCTA() {
  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-gradient-to-br from-[#0C2340] to-[#1a3a5c] rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 50 Q 150 30 300 50 T 600 50 T 900 50 T 1200 50" fill="none" stroke="#3DDC84" strokeWidth="2"/>
                <path d="M0 100 Q 150 80 300 100 T 600 100 T 900 100 T 1200 100" fill="none" stroke="#3DDC84" strokeWidth="2"/>
                <path d="M0 150 Q 150 130 300 150 T 600 150 T 900 150 T 1200 150" fill="none" stroke="#3DDC84" strokeWidth="2"/>
              </svg>
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl mb-4 text-white">
                Ready to Start Trading the Right Way?
              </h2>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                Choose a course that fits your level and take the first step toward profitable, independent trading.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={scrollToCourses}
                  className="bg-[#3DDC84] hover:bg-[#32c973] text-[#0C2340] text-lg px-8 group"
                >
                  View Courses on Promptearn
                  <FaArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button 
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-2 border-white text-white hover:bg-white/10"
                >
                  <a 
                    href="https://t.me/your_channel" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Contact Mentor
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
