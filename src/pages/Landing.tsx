
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import HeroAnimation from '@/components/HeroAnimation';
import BiasMeter from '@/components/BiasMeter';
import { useTheme } from '@/hooks/use-theme';
import { Card, CardContent } from '@/components/ui/card';

const Landing: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md' : ''}`}>
        <div className="container mx-auto flex items-center justify-between p-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
              BiasBuster
            </span>
            <Badge variant="glass" className="hidden sm:inline-flex">Beta</Badge>
          </motion.div>

          <div className="flex items-center space-x-2">
            <nav className="hidden md:flex items-center space-x-6 mr-6">
              <Link to="/" className="font-medium hover:text-primary transition-colors">Home</Link>
              <Link to="/tool" className="font-medium hover:text-primary transition-colors">Tool</Link>
              <Link to="/features" className="font-medium hover:text-primary transition-colors">Features</Link>
              <Link to="/impact" className="font-medium hover:text-primary transition-colors">Impact</Link>
              <Link to="/contact" className="font-medium hover:text-primary transition-colors">Contact</Link>
            </nav>

            <div className="flex space-x-2 items-center">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setTheme('light')} 
                className={`${theme === 'light' ? 'border-primary text-primary' : 'border-transparent'}`}
              >
                <Sun className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setTheme('dark')} 
                className={`${theme === 'dark' ? 'border-primary text-primary' : 'border-transparent'}`}
              >
                <Moon className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setTheme('aurora')} 
                className={`${theme === 'aurora' ? 'border-primary text-primary' : 'border-transparent'}`}
              >
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 pt-32 pb-16">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex-1">
            <motion.div variants={childVariants}>
              <Badge variant="success" className="mb-4">Ethical AI for HR</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
                Eliminating Hiring Bias One Word at a Time
              </h1>
            </motion.div>
            <motion.p variants={childVariants} className="text-xl mb-8 text-gray-600 dark:text-gray-300">
              Our AI-powered tool detects and eliminates unconscious bias in job descriptions, helping you build diverse and inclusive teams.
            </motion.p>
            <motion.div variants={childVariants} className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2 btn-gradient">
                <Link to="/tool">Try It Now <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/features">Explore Features</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link to="/impact">See Impact</Link>
              </Button>
            </motion.div>
          </div>
          <motion.div 
            variants={childVariants} 
            className="flex-1 flex justify-center"
          >
            <div className="w-full max-w-md">
              <HeroAnimation />
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-24 mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">How Biased Are Your Job Descriptions?</h2>
          <div className="flex justify-center">
            <div className="w-48 h-48">
              <BiasMeter value={65} animated={true} />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {[
            { 
              title: "Detect Bias", 
              description: "Our advanced AI identifies gender, age, racial and other biases in your text.",
              icon: "🔍",
            },
            { 
              title: "Get Suggestions", 
              description: "Receive instant recommendations for more inclusive alternatives.",
              icon: "💡",
            },
            { 
              title: "Attract Diverse Talent", 
              description: "Create job descriptions that appeal to all qualified candidates.",
              icon: "🌈",
            },
          ].map((feature, index) => (
            <Card key={index} className="glass card-hover">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Create More Inclusive Job Posts?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-gray-600 dark:text-gray-300">
            Join thousands of companies building more diverse teams with BiasBuster.
          </p>
          <Button asChild size="lg" className="btn-gradient">
            <Link to="/tool">Get Started for Free</Link>
          </Button>
        </motion.div>
      </div>

      <footer className="bg-gray-50 dark:bg-gray-900/50 backdrop-blur-sm mt-20 py-12 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
                BiasBuster
              </span>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                © 2025 BiasBuster. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-8">
              <Link to="/features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Features</Link>
              <Link to="/impact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Impact</Link>
              <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Contact</Link>
              <a href="https://github.com" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
