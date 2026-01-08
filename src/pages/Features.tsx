import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Wand2, Shield, Code, Brain, Goal, Layers, LineChart, Rocket } from 'lucide-react';

const Features: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const featureCards = [
    {
      icon: <Wand2 className="h-8 w-8 text-primary" />,
      title: "Smart Detection",
      description: "Our AI identifies subtle biased language that might discourage diverse candidates from applying.",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Inclusive Suggestions",
      description: "Get instant recommendations for more inclusive alternatives to biased terms.",
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: "Bias Scoring",
      description: "Quantify your job description's bias level with our comprehensive scoring system.",
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "Contextual Analysis",
      description: "Our algorithm understands context, not just keywords, for more accurate results.",
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: "Bias Categories",
      description: "Track specific bias types including gender, age, racial, socioeconomic and physical ability.",
    },
    {
      icon: <Goal className="h-8 w-8 text-primary" />,
      title: "One-Click Fix",
      description: "Apply all suggestions instantly with a single click and download your revised description.",
    },
  ];

  const steps = [
    {
      title: "Upload Your Job Description",
      description: "Paste your job description into BiasBuster's text editor.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      delay: 0
    },
    {
      title: "Analyze for Bias",
      description: "Our AI scans your text for biased language across multiple categories.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      delay: 200
    },
    {
      title: "Review Suggestions",
      description: "Examine highlighted terms and our inclusive alternatives.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      delay: 400
    },
    {
      title: "Download Bias-Free Version",
      description: "Get your revised job description ready for posting.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      delay: 600
    }
  ];

  const tabs = [
    {
      title: "How It Works",
      value: "tab1",
      content: (
        <div className="mt-8 grid gap-8">
          <p className="text-lg text-gray-600 dark:text-gray-300">
            BiasBuster uses advanced natural language processing to identify potentially biased language in job descriptions. Our system compares your text against a comprehensive database of terms that research has shown may discourage certain candidate groups from applying.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {steps.map((step, index) => (
              <div 
                key={index}
                data-aos="fade-up"
                data-aos-delay={step.delay}
                className="relative"
              >
                <div className="absolute -left-2 -top-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg z-10">
                  {index + 1}
                </div>
                <Card className="overflow-hidden h-full glass border-white/20">
                  <div className="h-32 overflow-hidden">
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Technology",
      value: "tab2",
      content: (
        <div className="mt-8">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            BiasBuster leverages cutting-edge AI and NLP technologies to deliver accurate and helpful bias detection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div data-aos="fade-right">
              <h3 className="text-xl font-bold flex items-center mb-4">
                <Code className="mr-2 h-5 w-5 text-primary" /> Natural Language Processing
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our algorithm breaks down text to understand context, sentiment, and implicit bias in language patterns.
              </p>
            </div>
            <div data-aos="fade-left">
              <h3 className="text-xl font-bold flex items-center mb-4">
                <Brain className="mr-2 h-5 w-5 text-primary" /> Machine Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our models continuously improve by learning from thousands of job descriptions and expert feedback.
              </p>
            </div>
            <div data-aos="fade-right" data-aos-delay="200">
              <h3 className="text-xl font-bold flex items-center mb-4">
                <Shield className="mr-2 h-5 w-5 text-primary" /> Research-Backed
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Built on peer-reviewed research about language bias in hiring and its effects on candidate diversity.
              </p>
            </div>
            <div data-aos="fade-left" data-aos-delay="200">
              <h3 className="text-xl font-bold flex items-center mb-4">
                <Rocket className="mr-2 h-5 w-5 text-primary" /> Cloud Infrastructure
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Secure, scalable cloud architecture ensures fast processing and reliable performance.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Examples",
      value: "tab3",
      content: (
        <div className="mt-8">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            See how BiasBuster transforms job descriptions to be more inclusive and appealing to all qualified candidates.
          </p>
          <div className="space-y-8">
            <div data-aos="fade-up" className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md p-6 rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-2 text-red-500">Original (Biased)</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    "Looking for a <span className="text-red-500 font-medium">strong</span> <span className="text-red-500 font-medium">chairman</span> to lead our team. The ideal candidate is a <span className="text-red-500 font-medium">young</span>, <span className="text-red-500 font-medium">energetic</span> go-getter with <span className="text-red-500 font-medium">salesman</span> experience. Must be <span className="text-red-500 font-medium">physically fit</span> and able to handle <span className="text-red-500 font-medium">man hours</span>."
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-green-500">Revised (Inclusive)</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    "Looking for a <span className="text-green-500 font-medium">capable</span> <span className="text-green-500 font-medium">chairperson</span> to lead our team. The ideal candidate is an <span className="text-green-500 font-medium">enthusiastic</span>, <span className="text-green-500 font-medium">motivated</span> professional with <span className="text-green-500 font-medium">sales</span> experience. Must be able to handle <span className="text-green-500 font-medium">work hours</span> effectively."
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Badge variant="outline" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800">70% Bias Reduction</Badge>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md p-6 rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-2 text-red-500">Original (Biased)</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    "We need a <span className="text-red-500 font-medium">digital native</span> with a degree from a <span className="text-red-500 font-medium">top-tier school</span> for this role. The <span className="text-red-500 font-medium">rockstar</span> candidate will be <span className="text-red-500 font-medium">articulate</span>, <span className="text-red-500 font-medium">ambitious</span>, and <span className="text-red-500 font-medium">culturally fit</span> with our team."
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-green-500">Revised (Inclusive)</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    "We need a <span className="text-green-500 font-medium">proficient with digital tools</span> candidate with a relevant degree for this role. The <span className="text-green-500 font-medium">highly skilled professional</span> will be an <span className="text-green-500 font-medium">effective communicator</span>, <span className="text-green-500 font-medium">goal-oriented</span>, and <span className="text-green-500 font-medium">aligned with our values</span>."
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Badge variant="outline" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800">85% Bias Reduction</Badge>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 pt-28 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="success" className="mb-4">Product Features</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary"
          >
            How BiasBuster Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Our AI-powered tool helps you create more inclusive job descriptions to attract diverse talent
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {featureCards.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full glass border-white/20 card-hover">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="bg-primary/10 dark:bg-primary/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 flex-grow">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <Tabs.Root defaultValue="tab1" className="w-full">
            <Tabs.List className="flex p-1 space-x-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md rounded-xl">
              {tabs.map((tab, index) => (
                <Tabs.Trigger
                  key={index}
                  value={tab.value}
                  className="flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-gray-600 data-[state=inactive]:dark:text-gray-300 data-[state=inactive]:hover:bg-white/10 data-[state=inactive]:dark:hover:bg-gray-700/30"
                >
                  {tab.title}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <Tabs.Content value="tab1">
              {tabs[0].content}
            </Tabs.Content>
            <Tabs.Content value="tab2">
              {tabs[1].content}
            </Tabs.Content>
            <Tabs.Content value="tab3">
              {tabs[2].content}
            </Tabs.Content>
          </Tabs.Root>
        </div>

        <div className="text-center">
          <Card className="max-w-3xl mx-auto glass border-white/20">
            <CardContent className="pt-12 pb-10 px-8">
              <h3 className="text-3xl font-bold mb-6">Ready to Create Inclusive Job Posts?</h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
                Start using BiasBuster today and attract more diverse candidates to your open positions.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="btn-gradient">
                  <Link to="/tool">Try It Free <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/impact">See Impact</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Features;
