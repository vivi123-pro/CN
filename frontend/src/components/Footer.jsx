import { motion } from 'motion/react';
import { IoLogoInstagram } from "react-icons/io5";
import { FaYoutube } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#0C2340] text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Brand */}
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-2">
              Forex Mastery Academy
            </h3>
            <p className="text-gray-400">
              Transparent Trading Education for Real Results
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://t.me/your_channel"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 hover:bg-[#3DDC84] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              aria-label="Telegram"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.121.098.155.23.171.324.016.094.036.308.02.474z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 hover:bg-[#3DDC84] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              aria-label="Instagram"
            >
              <IoLogoInstagram className="w-6 h-6" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 hover:bg-[#3DDC84] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              aria-label="YouTube"
            >
              <FaYoutube className="w-6 h-6" />
            </a>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8">
            <div className="text-center space-y-4">
              {/* Disclaimer */}
              <p className="text-sm text-gray-400 leading-relaxed max-w-3xl mx-auto">
                <strong className="text-gray-300">Disclaimer:</strong> Trading Forex involves substantial risk and may not be suitable for all investors. Past performance is not indicative of future results. This is a demo redesign concept created by Vivian for demonstration purposes only. All rights to content belong to Caleb Nwanneka.
              </p>

              {/* Copyright */}
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Forex Mastery Academy. All rights reserved.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
