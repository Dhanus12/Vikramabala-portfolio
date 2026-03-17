import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-[#070709]">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Vikrama Bala. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          Designed with ❤️ using React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
