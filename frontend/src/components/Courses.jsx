import { motion } from 'motion/react';
import { FaArrowRight } from "react-icons/fa6";
import { FaRegCheckCircle } from "react-icons/fa";


export function Courses() {
  const courses = [
    {
      title: 'Beginner Course',
      subtitle: 'Start Trading from Scratch',
      price: '₦15,000',
      level: 'Beginner',
      features: [
        'Forex fundamentals & terminology',
        'Understanding charts & candlesticks',
        'Risk management basics',
        'Setting up your first trades',
      ],
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Intermediate Course',
      subtitle: 'Develop Winning Strategies',
      price: '₦35,000',
      level: 'Intermediate',
      features: [
        'Advanced technical analysis',
        'Multiple trading strategies',
        'Market psychology & discipline',
        'Building a trading plan',
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true,
    },
    {
      title: 'Advanced Mastery',
      subtitle: 'Trade Like a Pro',
      price: '₦65,000',
      level: 'Advanced',
      features: [
        'Professional trading systems',
        'Advanced risk management',
        'Multi-timeframe analysis',
        'Scalping & swing strategies',
      ],
      color: 'from-orange-500 to-orange-600',
    },
    {
      title: 'Exclusive Telegram Access',
      subtitle: 'Private Market Insights & VIP Lessons',
      price: '₦5,000/month',
      level: 'All Levels',
      features: [
        'Daily market analysis',
        'Live trading sessions',
        'VIP-only strategies',
        'Priority mentor support',
      ],
      color: 'from-[#3DDC84] to-[#0C2340]',
    },
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#0C2340]">
            Courses That Fit Every Level and Budget
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the course that matches your experience and trading goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex"
            >
              <div className="flex flex-col w-full border-2 border-gray-200 hover:border-[#3DDC84] transition-all duration-300 hover:shadow-xl rounded-lg bg-white relative">
                {course.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#3DDC84] text-[#0C2340] px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="pb-4 p-6">
                  <div className={`w-full h-2 bg-gradient-to-r ${course.color} rounded-t-lg mb-4`}></div>
                  <span className="border border-gray-300 text-gray-600 px-3 py-1 rounded-full text-sm font-medium mb-3 inline-block">
                    {course.level}
                  </span>
                  <h3 className="text-xl mb-2 text-[#0C2340]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {course.subtitle}
                  </p>
                </div>

                <div className="flex-grow p-6 pt-0">
                  <div className="mb-6">
                    <p className="text-3xl text-[#0C2340]">
                      {course.price}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <FaRegCheckCircle className="w-5 h-5 text-[#3DDC84] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 pt-0">
                  <a
                    href="https://promptearn.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#0C2340] hover:bg-[#0C2340]/90 text-white px-4 py-3 rounded-md font-medium transition-colors group flex items-center justify-center gap-2"
                  >
                    View on Promptearn
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
