
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { HiOutlineBookOpen } from "react-icons/hi2";
import { TbMessageCircle } from "react-icons/tb";
import { FaCircleUser } from "react-icons/fa6";



export function AcademyFeatures() {
  const features = [
    {
      icon: HiOutlineBookOpen,
      title: 'Structured Learning',
      description: 'Step-by-step Forex lessons designed for all levels, from complete beginners to advanced traders.',
    },
    {
      icon: TbMessageCircle,
      title: 'Real Mentorship',
      description: 'Lifetime access to mentor support. Get your questions answered and receive personalized guidance.',
    },
    {
      icon: FaCircleUser,
      title: 'Community Access',
      description: 'Join our active Telegram trading group and connect with fellow traders learning and growing together.',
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
            Inside Forex Mastery Academy
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to become a confident, independent Forex trader
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 border-transparent hover:border-[#3DDC84] transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3DDC84] to-[#0C2340] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl mb-3 text-[#0C2340]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
