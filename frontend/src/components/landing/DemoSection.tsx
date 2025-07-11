'use client';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { FollowerPointerCard } from '../ui/following-pointer';

// import FeaturesSection from './FeatureSection';
// import { DotPattern } from '../magicui/dot-pattern';

const DemoSection = () => {
  const stats = [
    {
      value: '3 minutes',
      label: 'Setup time',
      description: 'From signup to organized inbox',
    },
    {
      value: '89%',
      label: 'Time saved',
      description: 'Less time managing, more time doing',
    },
    {
      value: 'Zero',
      label: 'Learning curve',
      description: 'Works instantly with no training required',
    },
  ];

  return (
    <section className="relative md:py-24 bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
      <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <FollowerPointerCard title="Demo Section" className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="text-center mb-16 relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 dark:from-neutral-200 dark:to-neutral-600 mb-2">
              BetterMail ,Works out of the box.
            </h2>
            <p className="text-xs max-w-2xl md:text-lg tracking-tight text-slate-600 dark:text-slate-400 md:max-w-3xl mx-auto leading-relaxed">
              Traditional email wasn't built for the modern flood of
              communication, leaving you overwhelmed, disorganized, and
              unproductive.
            </p>
          </motion.div>

          {/* Demo Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mb-16 overflow-hidden rounded-3xl shadow-xl"
          >
            <img
              src="/image.png"
              alt="App preview"
              className="w-full h-auto object-cover rounded-3xl"
            />
          </motion.div>

          {/* Stats */}
          <div className="  hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.15,
                  ease: 'easeOut',
                }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-md text-slate-700 dark:text-slate-300">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </FollowerPointerCard>
      </Container>
    </section>
  );
};

export default DemoSection;
