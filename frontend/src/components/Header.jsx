import { useState } from 'react';
import { IoMdMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";


export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const navigation = [
    { name: 'Home', id: 'hero' },
    { name: 'Features', id: 'academy-features' },
    { name: 'Mentor', id: 'about-mentor' },
    { name: 'Courses', id: 'courses' },
    { name: 'Testimonials', id: 'testimonials' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#3DDC84] to-[#0C2340] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FA</span>
              </div>
              <span className="text-xl font-bold text-[#0C2340]">Forex Mastery Academy</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-600 hover:text-[#0C2340] transition-colors duration-200 font-medium"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('courses')}
              className="border border-[#3DDC84] text-[#0C2340] hover:bg-[#3DDC84] hover:text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              View Courses
            </button>
            <button
              onClick={() => scrollToSection('courses')}
              className="bg-[#3DDC84] hover:bg-[#32c973] text-[#0C2340] px-4 py-2 rounded-md font-medium transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#0C2340] hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <IoMdClose className="w-6 h-6" /> : <IoMdMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-gray-600 hover:text-[#0C2340] transition-colors duration-200 font-medium py-2"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => scrollToSection('courses')}
                  className="w-full border border-[#3DDC84] text-[#0C2340] hover:bg-[#3DDC84] hover:text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  View Courses
                </button>
                <button
                  onClick={() => scrollToSection('courses')}
                  className="w-full bg-[#3DDC84] hover:bg-[#32c973] text-[#0C2340] px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
