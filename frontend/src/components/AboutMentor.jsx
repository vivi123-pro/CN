import { motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { FaCircleUser } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { FiShield } from "react-icons/fi";

export function AboutMentor() {
  const stats = [
    { icon: FaCircleUser, label: '1000+ Students', value: '1000+' },
    { icon: SlCalender, label: '5+ Years Experience', value: '5+ Years' },
    { icon: FiShield, label: 'Transparent Methods', value: 'Verified' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#3DDC84] to-[#0C2340] rounded-full opacity-20 blur-2xl"></div>
                <Avatar className="w-64 h-64 border-4 border-[#3DDC84] shadow-2xl relative">
                  <AvatarImage 
                    src="https://images.unsplash.com/photo-1758685845906-6f705cde4fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtZW50b3IlMjB0ZWFjaGVyfGVufDF8fHx8MTc2Mjc1MjQyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Caleb Nwanneka"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Badge className="mb-4 bg-[#3DDC84]/10 text-[#0C2340] border-[#3DDC84]/30">
                Your Mentor
              </Badge>
              
              <h2 className="text-3xl md:text-4xl mb-4 text-[#0C2340]">
                Meet Caleb Nwanneka, Your Forex Mentor
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Caleb has years of experience in Forex trading and is passionate about helping people gain financial independence through transparent education. His mission is to simplify Forex and help traders succeed on their own terms.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-1 gap-4 mt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-[#3DDC84]/20 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-[#0C2340]" />
                    </div>
                    <div>
                      <p className="text-gray-600">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
