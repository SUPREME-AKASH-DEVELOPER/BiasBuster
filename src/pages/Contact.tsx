
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, MessageCircle, Send, Check, Users } from 'lucide-react';

const Contact: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  const teamMembers = [
    {
      name: "Akash",
      role: "CEO & Co-founder",
      image: "data:image/jpeg;base64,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",
    },
    {
      name: "Shubham",
      role: "CTO & Co-founder",
      image: "https://media.licdn.com/dms/image/v2/D5603AQEt5CPok7i3Cg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1727077278453?e=1750291200&v=beta&t=V-o7Ute7TBphaus6qIvg2VFdYnyFaptLpMIblyeeOoU",
    },
    {
      name: "Ranveer Singh",
      role: "Head of AI Ethics",
      image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAPFBMVEXk5ueutLepsLPo6uursbXJzc/p6+zj5ea2u76orrKvtbi0ubzZ3N3O0dPAxcfg4uPMz9HU19i8wcPDx8qKXtGiAAAFTElEQVR4nO2d3XqzIAyAhUD916L3f6+f1m7tVvtNINFg8x5tZ32fQAIoMcsEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQTghAJD1jWtnXJPP/54IgNzZQulSmxvTH6oYXX4WS+ivhTbqBa1r26cvCdCu6i0YXbdZ0o4A1rzV+5IcE3YE+z58T45lqo7g1Aa/JY5tgoqQF3qb382x7lNzBLcxft+O17QUYfQI4IIeklKsPSN4i6LKj/7Zm8n99RbHJpEw9gEBXNBpKIYLJqKYRwjOikf//r+J8ZsVuacbqCMNleI9TqGLGqMzhnVdBOdd6F/RlrFijiCoVMk320CBIahUxTWI0KKEcJqKbMdpdJb5QvdHq6wCI5qhKlgGMS/RBHkubWDAE+QZxB4xhCyDiDkLZxgGEVdQldzSKbTIhmZkFkSEPcVvmBn2SMuZB9od7fQDsMiDdKJjFUSCQarM5WirZ3C2TT/htYnyPcPfgrFHWz0BI74gr6J/IZiGUxAZGQLqmvQLTrtE/Go4YxhVRIpEw+sww1IIcqr5NKmUUzLF3d4/qPkYIp2T/obPuemlojFUR4t9Q2Vojhb7BmgElWHzLPH8hucfpefPNFTVgs9h1AdU/Pin96vwWbWdf+X9Absn3OdO34aMdsDnP8WgKYisTqI6CkNGqZQo1XA6Ef6AU32SJzOcBukHPF07/xNSgmHKa5BOhtezv6mA/rYJpwXNAnbRZ1XuF3BzDcO3vpA3+ny2909gbqE4hhD3LIPhLLyBNhPZvbZ3B+3tPYa18A7auSlXQayKwTPNLKDcuOB0xPYKDPFTkWsevQPRZ1J8Hji9I1KQ34r7hZhrwNwOZ97QxNx0drwn4QI0wQk1DcEsfKCWKdxVvxPSNUIp/knmAXT+nT+Ko3+0H96rcNb3m1fx7MBTJdeBJ7uFcWsc0wvgAsC4pROW0l2inbAmIBv/7GZmuhQH6API2rr8T0e6yuZJ+80A9LZeG62T3tik31XwxtwZcizKuTHkMjB1WdZde4Kmic/A5ZI3rr1ae21d08PlVHYfAaxw9G9CYRbJ+8ZdbTcMRV1XM3VdF0M32vtoTdZ0+u29s0OttJ5bz64UwinjaFMVY9vkqc3KKSxN21Xl+0L4Q3Vuv1tYl0pqnX6ms4XetFz7gdZVAgUEoJntfOUe4ZwsHd9FzqQ3Vv6xe41l0XJcqcKl6TZvlv7ClAW3BsqQW4X7ypApB8dmTgK4IX5wvqIVj33HtD2qSG4BqznxdIefL27Y4sahi0MdIdvUsDva8agGGbCtITmCY31MHD2O0uIdh/0rJDQ1VX5Zdxz3rR2QDbv6qXl9vudzqQtGm1Jv9LDXOsfvvB7VcZ8PDKD0mQ1VHPYQ9O+Yj4hR1IUD8rBnn3ho2m8oQMxbCFiKlL2ioSW5heeJqegED52CzxCtcGD3Kv8Wms9EYLyUhwaFIhSMBClevWEmiK/Iaogu4H7sg6ppQhQG8RUqivuTGOAJOg6FfgW0q0M0PQMRMEgXaeNf3SYDZ8PIMI0+wHgr/MgN7wYwpiLjCCqM6ydUDZLQiB6nDdNC8SDyig3jPPpFXGcC9O8BUBDVmgBY59E7Md/35Loe/UVEECEJwYggJjELZ4J71SaQSBeC02n4Da29CayJNA28SAhd2CQyC1Xw6pSmGSINQVuMhAZp4DClan9MgmkDDNmezqwS8sgtlXK/EPBhoaSmYVC/F7IO1jQEdHOlabpKh3+jzLQSTUiq4X2I+Ip/zU8rlaqAvkS21ElR+gqu3zbjjL+hIAiCIAiCIAiCIAiCsCf/AKrfVhSbvA+DAAAAAElFTkSuQmCC",
    },
    {
      name: "Saksham",
      role: "Lead Developer",
      image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAPFBMVEXk5ueutLepsLPo6uursbXJzc/p6+zj5ea2u76orrKvtbi0ubzZ3N3O0dPAxcfg4uPMz9HU19i8wcPDx8qKXtGiAAAFTElEQVR4nO2d3XqzIAyAhUD916L3f6+f1m7tVvtNINFg8x5tZ32fQAIoMcsEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQTghAJD1jWtnXJPP/54IgNzZQulSmxvTH6oYXX4WS+ivhTbqBa1r26cvCdCu6i0YXbdZ0o4A1rzV+5IcE3YE+z58T45lqo7g1Aa/JY5tgoqQF3qb382x7lNzBLcxft+O17QUYfQI4IIeklKsPSN4i6LKj/7Zm8n99RbHJpEw9gEBXNBpKIYLJqKYRwjOikf//r+J8ZsVuacbqCMNleI9TqGLGqMzhnVdBOdd6F/RlrFijiCoVMk320CBIahUxTWI0KKEcJqKbMdpdJb5QvdHq6wCI5qhKlgGMS/RBHkubWDAE+QZxB4xhCyDiDkLZxgGEVdQldzSKbTIhmZkFkSEPcVvmBn2SMuZB9od7fQDsMiDdKJjFUSCQarM5WirZ3C2TT/htYnyPcPfgrFHWz0BI74gr6J/IZiGUxAZGQLqmvQLTrtE/Go4YxhVRIpEw+sww1IIcqr5NKmUUzLF3d4/qPkYIp2T/obPuemlojFUR4t9Q2Vojhb7BmgElWHzLPH8hucfpefPNFTVgs9h1AdU/Pin96vwWbWdf+X9Absn3OdO34aMdsDnP8WgKYisTqI6CkNGqZQo1XA6Ef6AU32SJzOcBukHPF07/xNSgmHKa5BOhtezv6mA/rYJpwXNAnbRZ1XuF3BzDcO3vpA3+ny2909gbqE4hhD3LIPhLLyBNhPZvbZ3B+3tPYa18A7auSlXQayKwTPNLKDcuOB0xPYKDPFTkWsevQPRZ1J8Hji9I1KQ34r7hZhrwNwOZ97QxNx0drwn4QI0wQk1DcEsfKCWKdxVvxPSNUIp/knmAXT+nT+Ko3+0H96rcNb3m1fx7MBTJdeBJ7uFcWsc0wvgAsC4pROW0l2inbAmIBv/7GZmuhQH6API2rr8T0e6yuZJ+80A9LZeG62T3tik31XwxtwZcizKuTHkMjB1WdZde4Kmic/A5ZI3rr1ae21d08PlVHYfAaxw9G9CYRbJ+8ZdbTcMRV1XM3VdF0M32vtoTdZ0+u29s0OttJ5bz64UwinjaFMVY9vkqc3KKSxN21Xl+0L4Q3Vuv1tYl0pqnX6ms4XetFz7gdZVAgUEoJntfOUe4ZwsHd9FzqQ3Vv6xe41l0XJcqcKl6TZvlv7ClAW3BsqQW4X7ypApB8dmTgK4IX5wvqIVj33HtD2qSG4BqznxdIefL27Y4sahi0MdIdvUsDva8agGGbCtITmCY31MHD2O0uIdh/0rJDQ1VX5Zdxz3rR2QDbv6qXl9vudzqQtGm1Jv9LDXOsfvvB7VcZ8PDKD0mQ1VHPYQ9O+Yj4hR1IUD8rBnn3ho2m8oQMxbCFiKlL2ioSW5heeJqegED52CzxCtcGD3Kv8Wms9EYLyUhwaFIhSMBClevWEmiK/Iaogu4H7sg6ppQhQG8RUqivuTGOAJOg6FfgW0q0M0PQMRMEgXaeNf3SYDZ8PIMI0+wHgr/MgN7wYwpiLjCCqM6ydUDZLQiB6nDdNC8SDyig3jPPpFXGcC9O8BUBDVmgBY59E7Md/35Loe/UVEECEJwYggJjELZ4J71SaQSBeC02n4Da29CayJNA28SAhd2CQyC1Xw6pSmGSINQVuMhAZp4DClan9MgmkDDNmezqwS8sgtlXK/EPBhoaSmYVC/F7IO1jQEdHOlabpKh3+jzLQSTUiq4X2I+Ip/zU8rlaqAvkS21ElR+gqu3zbjjL+hIAiCIAiCIAiCIAiCsCf/AKrfVhSbvA+DAAAAAElFTkSuQmCC",
    },
  ];

  const faqs = [
    {
      question: "How accurate is the bias detection?",
      answer: "BiasBuster uses a comprehensive database of potentially biased terms across multiple categories (gender, age, race, etc.). We achieve over 90% accuracy for explicit bias and continuously improve our contextual understanding."
    },
    {
      question: "Is my data kept private?",
      answer: "Absolutely. We do not store any job descriptions you analyze. All processing happens in your browser, and we have a strict privacy policy to protect your information."
    },
    {
      question: "Can I use BiasBuster for languages other than English?",
      answer: "Currently, BiasBuster supports English, with beta support for Spanish and French. We're working on expanding to more languages in the future."
    },
    {
      question: "Do you offer enterprise solutions?",
      answer: "Yes! Our enterprise plan includes API access, bulk processing, custom bias dictionaries, and advanced analytics. Contact us for details."
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 pt-28 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="success" className="mb-4">Get In Touch</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Have questions about BiasBuster? We're here to help you create more inclusive job descriptions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="glass border-white/20 h-full">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Akash Lakhwan"
                        required
                        className="w-full bg-white/60 dark:bg-gray-800/60"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="akash@example.com"
                        required
                        className="w-full bg-white/60 dark:bg-gray-800/60"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                      className="w-full bg-white/60 dark:bg-gray-800/60"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your question or feedback..."
                      required
                      rows={5}
                      className="w-full bg-white/60 dark:bg-gray-800/60"
                    />
                  </div>
                  <Button type="submit" className="btn-gradient w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" /> Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="glass border-white/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-primary" /> Email Us
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  <a href="mailto:hello@biasbuster.ai" className="hover:text-primary transition-colors">
                    akashlakhwan2329@gmail.com
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="glass border-white/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-primary" /> Call Us
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  <a href="tel:+1-555-123-4567" className="hover:text-primary transition-colors">
                    +91 (720) 635-4567
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="glass border-white/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-primary" /> Visit Us
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Chandigarh University<br />
                  Mohali, 140413<br />
                  India
                </p>
              </CardContent>
            </Card>

            <Card className="glass border-white/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold flex items-center">
                  <MessageCircle className="h-5 w-5 mr-3 text-primary" /> Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">Twitter</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">LinkedIn</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">GitHub</a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center">
            <Users className="h-8 w-8 mr-3 text-primary" /> Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden glass border-white/20 transition-transform duration-300 hover:scale-105">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="font-bold text-lg">{member.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="glass border-white/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 flex items-start">
                    <span className="bg-primary/10 text-primary p-2 rounded-md mr-3 flex-shrink-0">
                      <Check className="h-5 w-5" />
                    </span>
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 ml-12">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
