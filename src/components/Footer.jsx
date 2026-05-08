import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="text-2xl font-display font-bold text-primary mb-4">
          SBT.
        </div>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          Crafting premium digital experiences with modern tech and aesthetic precision.
        </p>
        <div className="flex justify-center gap-6 mb-8 text-sm uppercase tracking-widest font-bold">
          <a href="#home" className="hover:text-primary transition-colors">Home</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
        </div>
        <div className="w-full h-px bg-white/10 mb-8" />
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} Satya Bhargavi Talatam. All rights reserved. Built with React & Tailwind.
        </p>
      </div>
    </footer>
  )
}

export default Footer
