'use client';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { TextReveal } from '@/components/magicui/text-reveal';
import { ArrowRight, Check, Star } from 'lucide-react';
import { Link } from '@tanstack/react-router';

const CTASection = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 overflow-hidden">
      <Container className="relative z-10">
        <div className="text-center max-w-4xl  mx-auto">
          {/* Main Headline */}
          <motion.div
            // initial={{ opacity: 0, y: 20 }}
            // whileInView={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.5 }}
            // viewport={{ once: true }}
            className="mb-0"
          >
            <TextReveal className="text-3xl min-h-screen md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to Transform Your Email Experience?
            </TextReveal>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-blue-100 leading-relaxed mb-10"
          >
            Join thousands of professionals who've already transformed their
            productivity with BetterMail's AI-powered email management.
          </motion.p>

          {/* Benefits List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            {[
              '14-day free trial',
              'No credit card required',
              'Cancel anytime',
              'Setup in 3 minutes',
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 text-blue-100"
              >
                <div className="bg-white/20 p-1 rounded-full">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium">{benefit}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10"
          >
            <Link to="/login">
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group border-0 w-full sm:w-auto"
              >
                Start Free Trial Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-blue-700 px-8 py-4 text-base font-medium transition-all duration-300 w-full sm:w-auto"
            >
              Schedule Demo
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-blue-200"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <div className="flex text-yellow-300">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm sm:text-base">
                Rated 4.9/5 by 1,200+ happy users
              </span>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Subtle background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsla(0,0%,100%,0.05)_0%,rgba(0,0,0,0)_70%)]"></div>
      <div className="absolute -bottom-20 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30"></div>
      <div className="absolute top-10 right-1/4 w-48 h-48 bg-blue-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-20"></div>
    </section>
  );
};

export default CTASection;
