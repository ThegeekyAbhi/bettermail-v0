'use client';
import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';

import UnifiedInbox from './UnifiedComponent';

import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SparklesText } from '@/components/magicui/sparkles-text';
import { DotPattern } from '../magicui/dot-pattern';
import InteractiveEmailDemo from './InteractiveEmailDemo';

import IntegrationPanel from './IntegrationHero';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden z-20">
      <Container className="relative z-10 flex flex-col  lg:flex-row items-center justify-center min-h-screen py-20 gap-2 ">
        {/* Left Content */}
        <div className=" relative flex-1 flex flex-col items-center justify-center max-w-2xl  dark:bg-neutral-900 bg-neutral-50 py-12 min-h-[90vh] min-w-[95vw] rounded-3xl shadow-nerdy">
          <DotPattern
            className="px-6 py-10 max-h-[90vh] max-w-[95vw] z-0 opacity-70 dark:opacity-50"
            height={18}
            width={18}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center justify-center z-20 px-4 py-2 mb-0 text-sm font-medium text-blue-700 bg-blue-100/80 border border-blue-200 rounded-full dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50 backdrop-blur-sm"
          >
            <Zap className="w-4 h-4" />
            <span>AI-Powered Email Intelligence</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-center flex flex-col items-center justify-center"
          >
            <h1 className="text-4xl text-center lg:text-6xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
              AI-Powered Email <br />
              <span className="inline-flex flex-wrap items-center justify-center gap-2 w-full">
                built for <SparklesText>Productivity.</SparklesText>
              </span>
            </h1>
            <p className="text-md lg:text-md text-slate-600 tracking-tight dark:text-slate-400 leading-relaxed mb-2">
              Stop drowning in emails. BetterMail's AI automatically <br />
              categorizes, prioritizes, and organizes your inbox so you can
              focus on what matters most.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-8 z-10"
          >
            <Button
              asChild
              size="lg"
              className="bg-blue-600 group hover:bg-blue-700 text-white px-8 py-4 rounded-xl h-12 text-md font-medium"
            >
              <Link to="/signup">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-3 rounded-xl font-medium border-slate-300 dark:border-slate-700"
            ></Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400"
          >
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <span>No credit card required</span>
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <span>Free 14-day trial</span>
          </motion.div>
        </div>

        {/* Right Content - Interactive Demo */}
        <div className="absolute bottom-28 right-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0, right: 0 }}
            className="rounded-2xl hidden md:block cursor-pointer shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform duration-300">
              {/* <IntegrationPanel /> */}
              <UnifiedInbox />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 md:left-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0, right: 0 }}
            className="rounded-2xl cursor-pointer  shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform duration-300">
              <InteractiveEmailDemo />
            </div>
          </motion.div>
        </div>

        <div className="absolute top-28 right-[-250px] z-0">
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ rotate: 0, x: 0, right: 0 }}
            className="rounded-2xl shadow-lg hidden md:block shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
          >
            <div className="transform transition-transform cursor-pointer duration-300">
              {/* <UnifiedInbox /> */}
              <IntegrationPanel />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
