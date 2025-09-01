import React from 'react';
import { Globe2, FileCheck, Package2, BarChart3, Zap, Shield, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Chatbot from '../components/chat/Chatbot';

const features = [
  {
    icon: <FileCheck className="h-8 w-8 text-amazon-orange" />,
    title: 'HS Code Classification',
    description: 'AI-powered product classification with accurate HS codes for global compliance.',
    link: '/products'
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-amazon-orange" />,
    title: 'Tax & Duty Insights',
    description: 'Real-time duty calculations and tax implications for your target markets.',
    link: '/orders'
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-amazon-orange" />,
    title: 'Export Incentives',
    description: 'Discover available incentives and subsidies for your export business.',
    link: '/dashboard'
  },
  {
    icon: <Package2 className="h-8 w-8 text-amazon-orange" />,
    title: 'Smart Documentation',
    description: 'Generate compliant export documents automatically with AI assistance.',
    link: '/documents'
  }
];

const benefits = [
  'Automated IEC, AD Code, GST LUT compliance',
  'Real-time duty calculations',
  'AI-powered HS code classification',
  'Export incentive discovery',
  'Smart document generation',
  'Global market insights'
];

const stats = [
  { number: '500+', label: 'Products Classified' },
  { number: '50+', label: 'Countries Supported' },
  { number: '99.9%', label: 'Accuracy Rate' },
  { number: '24/7', label: 'Support Available' }
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-amazon-gray-dark via-amazon-gray-dark to-amazon-gray overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
            filter: 'blur(1px) brightness(0.3)'
          }}
        ></div>
        <div className="absolute inset-0 bg-amazon-gray-dark/70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-amazon-orange/20 rounded-full">
                <Globe2 className="h-16 w-16 text-amazon-orange" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              <span className="block">Streamline Your</span>
              <span className="block text-amazon-orange">Global Exports</span>
              <span className="block text-4xl md:text-5xl font-normal text-gray-300 mt-4">with AI-Powered Compliance</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-300 leading-relaxed">
              From HS code classification to export documentation, CrossWise handles the complexity 
              of international trade compliance so you can focus on growing your business globally.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="group inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-white bg-amazon-orange hover:bg-amazon-orange-dark transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center px-8 py-4 border-2 border-amazon-orange text-lg font-medium rounded-lg text-amazon-orange hover:bg-amazon-orange hover:text-white transition-all duration-200"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-amazon-orange/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-amazon-orange/5 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-amazon-orange/15 rounded-full animate-ping"></div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-amazon-orange mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-amazon-gray-dark mb-4">
              Powerful Features for Global Trade
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to expand your business internationally with confidence and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-amazon-orange/10 rounded-lg mb-6 group-hover:bg-amazon-orange/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-amazon-gray-dark mb-4 group-hover:text-amazon-orange transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center text-amazon-orange group-hover:translate-x-2 transition-transform">
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-amazon-gray-dark mb-8">
                Why Choose CrossWise?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-amazon-orange mr-4 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/products"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-amazon-orange hover:bg-amazon-orange-dark transition-colors"
                >
                  Start Your Export Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                className="rounded-2xl shadow-2xl"
                src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Global trade and logistics"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-amazon-orange rounded-full flex items-center justify-center shadow-lg">
                <Zap className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative bg-amazon-gray-dark py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to Go Global?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of Indian SMBs who trust CrossWise for their international trade needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-amazon-gray-dark bg-amazon-orange hover:bg-amazon-orange-dark transform hover:scale-105 transition-all duration-200"
            >
              <Shield className="mr-2 h-6 w-6" />
              Start Free Trial
            </Link>
            <Link
              to="/documents"
              className="inline-flex items-center px-8 py-4 border-2 border-amazon-orange text-lg font-medium rounded-lg text-amazon-orange hover:bg-amazon-orange hover:text-white transition-all duration-200"
            >
              Generate Documents
            </Link>
          </div>
        </div>
        </div>
      </div>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}