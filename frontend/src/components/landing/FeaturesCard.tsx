import { motion } from 'motion/react';
import { DotPattern } from '../magicui/dot-pattern';
import FeatureSection from './FeatureSection';

const FeaturesCard = () => {
  return (
    <div className="flex-col relative px-4 my-4 z-[100] max-w-[80vw] mt-2 h-[80] rounded-3xl py-8 pt-10 bg-neutral-50 dark:bg-neutral-900  min-h-[90vh] min-w-[90vw] flex items-center justify-center mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="text-center mb-2 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 dark:from-neutral-200 dark:to-neutral-600 mb-2">
          Features Out of the Box
        </h2>
        <p className="text-md md:text-lg tracking-tight text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Traditional email wasn't built for the modern flood of communication,
          leaving you overwhelmed, disorganized, and unproductive.
        </p>
      </motion.div>
      <DotPattern height={24} width={24} className="z-0 opacity-40 rounded-3xl " />
      <FeatureSection />
    </div>
  );
};
export default FeaturesCard;
