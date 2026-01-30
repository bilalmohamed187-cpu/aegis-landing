'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Cpu, FileCheck, ArrowRight, Server, Eye, Fingerprint } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-midnight/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-stone" strokeWidth={1.5} />
            <span className="font-serif font-bold text-2xl tracking-tighter text-stone">
              AEGIS
            </span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-sm text-stone-muted hover:text-stone transition-colors hidden md:block">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-stone-muted hover:text-stone transition-colors hidden md:block">
              How It Works
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 text-sm font-medium text-midnight bg-stone rounded-full hover:bg-white transition-colors"
            >
              Request Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#e4e4e7 1px, transparent 1px), linear-gradient(90deg, #e4e4e7 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-surface-border text-sm text-stone-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Trusted by Defense Contractors
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-stone mb-8 leading-[0.95]"
          >
            AI That Stays<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              On Your Laptop
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-stone-muted max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Automate your RFP proposals without ever connecting to the internet.
            <br className="hidden md:block" />
            <span className="text-stone">Your data never leaves your building.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 bg-stone text-midnight font-semibold rounded-full hover:bg-white transition-all"
            >
              See It In Action
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 px-8 py-4 text-stone-muted hover:text-stone transition-colors"
            >
              How It Works
            </a>
          </motion.div>

          {/* Trust Logos Placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 pt-12 border-t border-surface-border"
          >
            <p className="text-sm text-stone-dim mb-6">Used by teams who can't take chances with their data</p>
            <div className="flex items-center justify-center gap-12 opacity-40">
              <div className="text-stone font-bold text-lg tracking-wider">DEFENSE</div>
              <div className="text-stone font-bold text-lg tracking-wider">AEROSPACE</div>
              <div className="text-stone font-bold text-lg tracking-wider">GOVERNMENT</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-32 px-6 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tighter text-stone mb-8">
              Don't feed your trade secrets to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">the cloud</span>.
            </h2>
            <p className="text-xl text-stone-muted leading-relaxed max-w-3xl mx-auto">
              Pricing strategies. Security protocols. Past wins. 
              <br className="hidden md:block" />
              If you paste them into ChatGPT, <span className="text-stone">they're gone</span>.
              <br className="hidden md:block" />
              AEGIS keeps them safe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter text-stone mb-4">
              What You Get
            </h2>
            <p className="text-stone-muted text-lg">
              Powerful AI. Complete privacy. Zero compromises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cpu,
                title: "Runs 100% Offline",
                description: "The AI runs on your own hardware, not ours. No internet connection required. Ever.",
                color: "purple"
              },
              {
                icon: FileCheck,
                title: "Instant Compliance Checks",
                description: "Drop in a PDF and get a checklist of every requirement in seconds. No more manual scanning.",
                color: "blue"
              },
              {
                icon: Lock,
                title: "Works in Secure Facilities",
                description: "Built for disconnected networks. Deploy it in your SCIF or air-gapped environment.",
                color: "emerald"
              },
              {
                icon: Eye,
                title: "See Every Action",
                description: "A simple log shows exactly what the AI read and wrote. Total transparency. Complete accountability.",
                color: "amber"
              },
              {
                icon: Fingerprint,
                title: "Privacy Shield",
                description: "Automatically blocks names, phone numbers, and sensitive info before the AI processes anything.",
                color: "rose"
              },
              {
                icon: Server,
                title: "Your Hardware, Your Rules",
                description: "Runs on your servers, your data center. We give you the software. You keep full control.",
                color: "cyan"
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-surface rounded-2xl border border-surface-border hover:border-stone-dim/50 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${feature.color}-500/10 mb-6`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-400`} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone mb-3">
                  {feature.title}
                </h3>
                <p className="text-stone-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter text-stone mb-4">
              How It Works
            </h2>
            <p className="text-stone-muted text-lg max-w-2xl mx-auto">
              Four simple steps. Everything happens on your machine.
            </p>
          </motion.div>

          {/* Workflow Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-midnight rounded-3xl border border-surface-border p-8 md:p-12"
          >
            <div className="grid md:grid-cols-4 gap-8 items-center">
              {[
                { label: "Drag & Drop", sub: "Add your documents" },
                { label: "Safety Scan", sub: "PII gets blocked" },
                { label: "Processing", sub: "AI analyzes locally" },
                { label: "Draft Ready", sub: "Get your output" },
              ].map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-elevated border border-surface-border flex items-center justify-center">
                    <span className="text-2xl font-bold text-stone">{index + 1}</span>
                  </div>
                  <h4 className="font-semibold text-stone mb-1">{step.label}</h4>
                  <p className="text-sm text-stone-dim">{step.sub}</p>
                  
                  {/* Arrow */}
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 -right-4 transform translate-x-1/2">
                      <ArrowRight className="w-6 h-6 text-stone-dim" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Security Badge */}
            <div className="mt-12 pt-8 border-t border-surface-border flex flex-wrap items-center justify-center gap-6 text-sm text-stone-dim">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                CMMC Ready
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                ITAR Compliant
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                No Cloud Required
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tighter text-stone mb-6">
              See it for yourself.
            </h2>
            <p className="text-xl text-stone-muted mb-10 max-w-2xl mx-auto">
              Book a 20-minute demo. We'll show you how it works, answer your questions, and see if it's a fit.
            </p>
            <a
              href="mailto:aegis.rfp.demo@gmail.com"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity text-lg"
            >
              Book a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="mt-6 text-stone-dim text-sm">
              Or reach out: aegis.rfp.demo@gmail.com
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-surface-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-stone-muted" strokeWidth={1.5} />
            <span className="font-serif font-bold text-lg tracking-tighter text-stone-muted">
              AEGIS
            </span>
          </div>
          <p className="text-sm text-stone-dim">
            © 2026 AEGIS AI. Washington, DC.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-stone-dim hover:text-stone transition-colors">
              Security
            </a>
            <a href="#" className="text-sm text-stone-dim hover:text-stone transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
