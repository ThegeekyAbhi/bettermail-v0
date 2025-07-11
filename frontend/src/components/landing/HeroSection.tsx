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
    <section className="relative  w-screen bg-neutral-100 h-[85vh] md:h-screen dark:bg-neutral-900 overflow-hidden z-20 mb-12 ">
      <Container className="relative z-10 w-screen h-screen flex flex-col lg:flex-row items-center md:justify-center min-h-screen rounded-3xl lg:px-8">
        {/* Left Content */}
        <div className="relative w-screen h-screen flex-1 flex   flex-col md:h-[90vh] md:min-w-[95vw] mt-10 md:mt-0 items-center justify-start  dark:bg-neutral-900 bg-neutral-50 py-8 sm:py-12 lg:py-16 px-6 sm:px-8 lg:px-12  lg:min-h-[90vh] rounded-2xl sm:rounded-3xl shadow-nerdy">
          <DotPattern
            className="absolute flex h-screen w-screen rounded-3xl p-4 items-center justify-center inset-0 z-0 opacity-30 md:h-[90vh] md:w-[95vw] sm:opacity-50 lg:opacity-70 dark:opacity-30 lg:dark:opacity-50"
            height={18}
            width={18}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-20 inline-flex items-center justify-center px-3 sm:px-4 py-2 mb-6 sm:mb-8 text-xs sm:text-sm font-medium text-blue-700 bg-blue-100/80 border border-blue-200 rounded-full dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50 backdrop-blur-sm"
          >
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            <span>AI-Powered Email Intelligence</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-20 mb-5 sm:mb-10 lg:mb-12 text-center flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-white leading-tight sm:leading-tight lg:leading-tight">
              <span className="block md:mt-2  sm:mt-3">
                AI-Powered Email <br />
                Built For
                <SparklesText className="text-3xl text-blue-300 inline ml-2 sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl">
                  Productivity.
                </SparklesText>
              </span>
            </h1>
            <p className="text-xs sm:text-base lg:text-lg text-slate-600 dark:text-slate-400 leading-relaxed md:max-w-xl sm:max-w-2xl  px-2 sm:px-0">
              BetterMail’s AI sorts and prioritizes your inbox, so you can focus
              on what matters.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-20 flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12 sm:w-auto"
          >
            <SignupModal
              trigger={
                <Button
                  size="lg"
                  className="bg-blue-600 max-w-2xl cursor-pointer group hover:bg-blue-700 text-white md:px-5 px-2 sm:px-2 py-3 sm:py-4 rounded-xl h-12 sm:h-14 text-sm sm:text-base font-medium  "
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              }
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative z-20 flex  gap-0 flex-row items-center  sm:gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
          >
            <span className="text-center  md:block sm:text-left">
              No credit card required |
            </span>
            <div className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <span className="text-center sm:text-left ml-2">
              {' '}
              Free 14-day trial
            </span>
          </motion.div>
        </div>

        {/* Right Content - Interactive Demo - Desktop Only */}
        <div className="absolute bottom-16 sm:bottom-20 lg:bottom-28 right-[-200px] sm:right-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="rounded-2xl hidden lg:block cursor-pointer shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform duration-300">
              <UnifiedInbox />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-[-200px] sm:left-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="rounded-2xl hidden lg:block cursor-pointer shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform duration-300">
              <InteractiveEmailDemo />
            </div>
          </motion.div>
        </div>

        <div className="absolute top-16 sm:top-20 lg:top-28 right-[-200px] sm:right-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0 }}
            className="rounded-2xl shadow-lg hidden lg:block shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform cursor-pointer duration-300">
              <IntegrationPanel />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
