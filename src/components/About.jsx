import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-xl" />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                alt="Satya Bhargavi Talatam" 
                className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
          </motion.div>
          
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I am a dedicated Full Stack Developer with 3+ years of experience in building scalable web applications. My passion lies in solving complex problems through clean, efficient code and intuitive design.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Based in India, I've worked with various startups and international clients, helping them transform their ideas into reality. Currently, I'm focusing on exploring AI integration in web apps and mastering cloud architectures.
            </p>
            <div className="flex gap-4">
              <div className="text-center">
                <span className="block text-2xl font-bold text-primary">50+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Projects</span>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <span className="block text-2xl font-bold text-primary">3+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Years Exp</span>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <span className="block text-2xl font-bold text-primary">10+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
