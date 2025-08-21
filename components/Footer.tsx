'use client';

import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/eda.saner.902', icon: '📘' },
    { name: 'Instagram', href: 'https://www.instagram.com/saneredaa?igsh=ZTIzNDFnY3N6b3p0', icon: '📷' },
    { name: 'GitHub', href: 'https://github.com/sweet16-web', icon: '💻' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Graphic Design',
    'Brand Identity',
    'UI/UX Design',
    'Interpretation Services',
    'Translation',
    'Creative Consultation',
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-3">
                E
              </div>
              <h3 className="text-2xl font-bold">Eda Saner</h3>
            </div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Passionate graphics designer and aspiring interpreter, bridging cultures through creative visual communication 
              and multilingual expertise.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Mail size={16} className="mr-3 text-primary" />
                <span>edasaner3@gmail.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone size={16} className="mr-3 text-primary" />
                <span>+90 552 565 42 65</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin size={16} className="mr-3 text-primary" />
                <span>Istanbul, Turkey</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-2xl hover:scale-125 transition-transform duration-300"
                  title={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            
            {/* Newsletter Signup */}
            <div className="text-center md:text-right">
              <p className="text-gray-300 text-sm mb-2">Stay updated with my latest work</p>
              <div className="flex max-w-sm">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-primary focus:border-primary text-white"
                />
                <button className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-r-lg hover:from-primary/90 hover:to-secondary/90 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="text-gray-400 text-sm mb-2 md:mb-0">
              © {currentYear} Eda Saner. All rights reserved.
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 mx-2 animate-pulse" />
              <span>and lots of creativity</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}