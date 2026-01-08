
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import CountUp from '@/components/CountUp';
import { ChevronLeft, ChevronRight } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Impact: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  
  const quotes = [
    {
      text: "BiasBuster has helped us increase our diverse candidate pool by 40% in just three months. A game-changer for our hiring process.",
      author: "Sarah Chen",
      role: "Head of HR, TechNova Inc."
    },
    {
      text: "Since implementing BiasBuster, we've seen a 35% increase in female applicants for engineering roles. The tool pays for itself.",
      author: "Michael Rodriguez",
      role: "DEI Manager, Global Solutions"
    },
    {
      text: "The bias analysis has opened our eyes to subtle language issues we weren't aware of. Our job posts are now genuinely inclusive.",
      author: "Jamal Washington",
      role: "Talent Acquisition, Horizon Health"
    }
  ];

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev === quotes.length - 1 ? 0 : prev + 1));
  };

  const prevQuote = () => {
    setCurrentQuote((prev) => (prev === 0 ? quotes.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextQuote();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: ['Gender Bias', 'Age Bias', 'Racial Bias', 'Physical Bias', 'Overall Bias'],
    datasets: [
      {
        label: 'Before BiasBuster',
        data: [68, 72, 56, 64, 65],
        backgroundColor: 'rgba(239, 68, 68, 0.7)',
      },
      {
        label: 'After BiasBuster',
        data: [12, 15, 8, 10, 11],
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Bias Reduction in Job Descriptions',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Bias Score'
        }
      }
    }
  };

  const BarChartComponent = () => {
    const [chartRendered, setChartRendered] = useState(false);
    
    useEffect(() => {
      // Simulate chart loading
      const timer = setTimeout(() => {
        setChartRendered(true);
      }, 500);
      
      return () => clearTimeout(timer);
    }, []);
    
    return (
      <div className={`transition-opacity duration-500 ${chartRendered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-lg">
          {chartRendered ? (
            <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
              Bar Chart Would Render Here
              <p className="text-sm">(Chart.js visualization)</p>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 pt-28 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="success" className="mb-4">Real-World Results</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary"
          >
            The Impact of Bias-Free Hiring
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            See how companies are building more diverse teams and creating inclusive workplaces with BiasBuster
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl p-6 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-6">Bias Reduction Results</h2>
            <BarChartComponent />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div className="grid grid-cols-2 gap-6 mb-6">
              <Card className="glass border-white/20">
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">More Diverse Applicants</h3>
                  <div className="text-4xl font-bold text-primary">
                    <CountUp end={42} suffix="%" />
                  </div>
                </CardContent>
              </Card>
              <Card className="glass border-white/20">
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">Reduced Bias Score</h3>
                  <div className="text-4xl font-bold text-primary">
                    <CountUp end={83} suffix="%" />
                  </div>
                </CardContent>
              </Card>
              <Card className="glass border-white/20">
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">Companies Using BiasBuster</h3>
                  <div className="text-4xl font-bold text-primary">
                    <CountUp end={2750} suffix="+" />
                  </div>
                </CardContent>
              </Card>
              <Card className="glass border-white/20">
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">Job Posts Improved</h3>
                  <div className="text-4xl font-bold text-primary">
                    <CountUp end={168} suffix="k" />
                  </div>
                </CardContent>
              </Card>
            </div>
            <Card className="glass border-white/20 flex-grow">
              <CardContent className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold mb-4">Why It Matters</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Research shows that diverse teams perform better, are more innovative, and make better decisions. 
                  By eliminating biased language from your job descriptions, you can:
                </p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300 list-disc pl-5 mb-4">
                  <li>Attract a wider pool of qualified candidates</li>
                  <li>Reduce unconscious bias in your hiring process</li>
                  <li>Build more diverse and inclusive teams</li>
                  <li>Improve your employer brand and reputation</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-8">What Our Users Say</h2>
          <div className="relative max-w-3xl mx-auto">
            <Button 
              variant="outline" 
              size="icon" 
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10"
              onClick={prevQuote}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10"
              onClick={nextQuote}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
            <div className="overflow-hidden">
              <motion.div 
                className="flex"
                initial={false}
                animate={{ x: `${-currentQuote * 100}%` }}
                transition={{ duration: 0.5 }}
              >
                {quotes.map((quote, index) => (
                  <Card key={index} className="glass border-white/20 min-w-full">
                    <CardContent className="p-8 text-center">
                      <svg className="w-12 h-12 text-gray-400 mx-auto mb-4 opacity-20" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                      </svg>
                      <p className="text-xl mb-6 text-gray-600 dark:text-gray-300">"{quote.text}"</p>
                      <h4 className="font-bold text-lg">{quote.author}</h4>
                      <p className="text-gray-500 dark:text-gray-400">{quote.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            </div>
            <div className="flex justify-center mt-6 space-x-2">
              {quotes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuote(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentQuote === index ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to quote ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-center">
          <Card className="max-w-3xl mx-auto glass border-white/20">
            <CardContent className="pt-12 pb-10 px-8">
              <h3 className="text-3xl font-bold mb-6">Start Your Inclusive Hiring Journey</h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
                Join thousands of companies using BiasBuster to build more diverse and inclusive teams.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="btn-gradient">
                  <Link to="/tool">Try BiasBuster Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Impact;
