'use client';
import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';

import UnifiedInbox from './UnifiedComponent';

import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SparklesText } from '@/components/magicui/sparkles-text';
import { DotPattern } from '../magicui/dot-pattern';
import InteractiveEmailDemo from './InteractiveEmailDemo';

import IntegrationPanel from './IntegrationHero';
import { SignupModal } from '../AuthModals';

const HeroSection = () => {
  return (
    <section className="relative w-full bg-neutral-100 dark:from-[#0f0f0f] dark:to-[#1a1a1a] dark:bg-gradient-to-br overflow-hidden z-20 mb-6">
      <Container className="relative z-10 w-full h-full flex flex-col items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="relative py-32 w-full md:mt-10 min-w-[90vw] flex flex-col items-center justify-center bg-neutral-50 dark:from-[#121212] dark:to-[#1f1f1f] dark:bg-gradient-to-br sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-12 p lg:min-h-[90vh] rounded-2xl sm:rounded-3xl shadow-nerdy">
          <DotPattern
            className="absolute min-w-[90vw] flex items-center justify-center inset-0 z-0 opacity-30 sm:opacity-50 lg:opacity-70 dark:opacity-30 lg:dark:opacity-50 rounded-2xl sm:rounded-3xl"
            height={18}
            width={18}
          />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-20 inline-flex items-center justify-center px-3 sm:px-4 py-2 mb-6 sm:mb-8 text-xs sm:text-sm font-medium text-blue-700 bg-blue-100/80 border border-blue-200 rounded-full dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50 backdrop-blur-sm"
          >
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            <span>AI-Powered Email Intelligence</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-20 mb-6 sm:mb-8 lg:mb-10 text-center text-3xl md:text-xl flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white leading-tight max-w-4xl">
              <span className="block">
                AI-Powered Email <br /> Built For{' '}
                <SparklesText className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-blue-300 inline">
                  Productivity.
                </SparklesText>
              </span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl px-2 sm:px-0">
              BetterMail's AI sorts and prioritizes your inbox, so you can focus
              on what matters.
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-20 flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 lg:mb-10 w-full sm:w-auto"
          >
            <SignupModal
              trigger={
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl h-12 sm:h-14 text-sm sm:text-base font-medium transition-all duration-200 group w-full sm:w-auto"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              }
            />
          </motion.div>

          {/* Features Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative z-20 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
          >
            <span className="text-center sm:text-left">
              No credit card required
            </span>
            <div className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <span className="text-center sm:text-left">Free 14-day trial</span>
          </motion.div>
        </div>

        {/* Desktop Demo Components - Only visible on large screens */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          {/* Bottom Right Component */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="absolute bottom-20 right-[-150px] xl:right-[-200px] z-0 pointer-events-auto"
          >
            <div className="rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden cursor-pointer transition-transform duration-300">
              <UnifiedInbox />
            </div>
          </motion.div>

          {/* Bottom Left Component */}
          <motion.div
            initial={{ opacity: 0, x: -30, rotate: -2 }}
            animate={{ opacity: 1, x: 0, rotate: -5 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="absolute bottom-20 left-[-150px] xl:left-[-200px] z-0 pointer-events-auto"
          >
            <div className="rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden cursor-pointer transition-transform duration-300">
              <InteractiveEmailDemo />
            </div>
          </motion.div>

          {/* Top Right Component */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 8 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="absolute top-20 right-[-150px] xl:right-[-200px] z-0 pointer-events-auto"
          >
            <div className="rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden cursor-pointer transition-transform duration-300">
              <IntegrationPanel />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
