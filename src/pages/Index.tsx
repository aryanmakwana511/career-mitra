import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Target,
  TrendingUp,
  Map,
  GraduationCap,
  Users,
  Sparkles,
  BarChart3,
  Compass,
  ArrowRight,
  Lightbulb,
  Rocket,
} from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import Navbar from "@/components/Navbar";

const features = [
  {
    icon: Brain,
    title: "Expert Career Engine",
    description: "Expert-crafted recommendations based on your interests, skills, personality, and market trends.",
  },
  {
    icon: Map,
    title: "Dynamic Roadmaps",
    description: "5–10 year personalized career paths with milestones, skills, and certification checkpoints.",
  },
  {
    icon: TrendingUp,
    title: "Market Forecasting",
    description: "Real-time job market analysis and demand prediction powered by live industry data.",
  },
  {
    icon: Target,
    title: "Skill Gap Analysis",
    description: "Identify missing skills and get curated course recommendations to bridge the gap.",
  },
  {
    icon: GraduationCap,
    title: "Scholarship Finder",
    description: "Financial planning with scholarship matching based on your profile and location.",
  },
  {
    icon: Users,
    title: "Expert Mentor Network",
    description: "Human expert guidance from seasoned career professionals for comprehensive career support.",
  },
];

const stats = [
  { value: "50K+", label: "Students Guided" },
  { value: "200+", label: "Career Paths" },
  { value: "95%", label: "Accuracy Rate" },
  { value: "40+", label: "Industries" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative gradient-hero min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-[100px] animate-pulse-glow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 pt-20 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-primary-foreground/80">
                Expert Career Guidance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-primary-foreground">Discover Your</span>
              <br />
              <span className="text-gradient-accent">Perfect Career</span>
              <br />
              <span className="text-primary-foreground">Path</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-primary-foreground/60 mb-8 max-w-xl"
            >
              From Class 8 to College — get hyper-personalized career recommendations from industry experts, psychometric analysis, and real-time market data.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/assessment">
                <Button variant="accent" size="lg" className="h-12 px-8 text-base">
                  Start Assessment
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link to="/results">
                <Button variant="heroOutline" size="lg" className="h-12 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  View Demo Results
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Floating cards */}
          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/10 rounded-2xl p-5 mb-4 w-64"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground text-sm font-semibold">Top Match</p>
                  <p className="text-primary-foreground/50 text-xs">98% confidence</p>
                </div>
              </div>
              <p className="text-primary-foreground/80 text-sm">AI/ML Engineer</p>
              <div className="mt-2 w-full bg-primary-foreground/10 rounded-full h-1.5">
                <div className="gradient-accent h-1.5 rounded-full w-[98%]" />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/10 rounded-2xl p-5 w-64 ml-8"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground text-sm font-semibold">Market Trend</p>
                  <p className="text-primary-foreground/50 text-xs">↑ 34% growth</p>
                </div>
              </div>
              <p className="text-primary-foreground/80 text-sm">Data Science Demand</p>
              <div className="mt-2 w-full bg-primary-foreground/10 rounded-full h-1.5">
                <div className="gradient-primary h-1.5 rounded-full w-[85%]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-gradient-primary">{stat.value}</p>
                <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-4">
              <Compass className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Features</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to
              <span className="text-gradient-primary"> Navigate Your Future</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Created by experts, informed by psychometric analysis, and powered by real-time market data
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <Rocket className="w-12 h-12 text-accent mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Discover Your Path?
              </h2>
              <p className="text-primary-foreground/60 max-w-lg mx-auto mb-8">
                Take our 5-minute expert assessment and get personalized career recommendations with confidence scores and roadmaps.
              </p>
              <Link to="/assessment">
                <Button variant="accent" size="lg" className="h-12 px-10 text-base">
                  Start Free Assessment
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <img src="/WhatsApp Image 2026-02-19 at 12.47.22 PM.jpeg" alt="Career Mitra Logo" className="w-7 h-7 rounded-md object-cover" />
            Career Mitra
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Career Mitra. Expert-driven career guidance for every student.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
