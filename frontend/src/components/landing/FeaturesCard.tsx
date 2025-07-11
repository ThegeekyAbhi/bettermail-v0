import { motion } from 'motion/react';
import { DotPattern } from '../magicui/dot-pattern';
import { FeaturesSection } from './FeatureSection';

const FeaturesCard = () => {
  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8 my-8 sm:my-12 z-[100] max-w-7xl mx-auto">
      <div className="relative bg-neutral-50 dark:bg-neutral-900 rounded-2xl sm:rounded-3xl py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 min-h-screen overflow-hidden">
        <DotPattern
          height={24}
          width={24}
          className="absolute inset-0 z-0 opacity-40 rounded-2xl sm:rounded-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 lg:mb-16 relative z-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 dark:from-neutral-200 dark:to-neutral-600 mb-4 sm:mb-6">
            Features Out of the Box
          </h2>
          <p className="text-sm sm:text-base md:text-lg tracking-tight text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Traditional email wasn't built for the modern flood of
            communication, leaving you overwhelmed, disorganized, and
            unproductive.
          </p>
        </motion.div>

        <div className="relative z-10">
          <FeaturesSection />
        </div>
      </div>
    </div>
  );
};

export default FeaturesCard;
