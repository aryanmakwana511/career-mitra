import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import CareerCard from "@/components/CareerCard";
import RoadmapTimeline from "@/components/RoadmapTimeline";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  Target,
  BookOpen,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const careers = [
  {
    title: "AI/ML Engineer",
    confidence: 96,
    salary: "₹12–40 LPA",
    growth: "+34%",
    demand: "Very High",
    description: "Design and build intelligent systems using machine learning and deep learning.",
    skills: ["Python", "TensorFlow", "Statistics", "Data Structures"],
    color: "primary" as const,
  },
  {
    title: "Data Scientist",
    confidence: 91,
    salary: "₹10–35 LPA",
    growth: "+28%",
    demand: "High",
    description: "Extract insights from complex data using statistics, ML, and visualization.",
    skills: ["Python", "SQL", "Machine Learning", "Visualization"],
    color: "accent" as const,
  },
  {
    title: "Product Designer",
    confidence: 85,
    salary: "₹8–28 LPA",
    growth: "+22%",
    demand: "High",
    description: "Create user-centered digital products combining research, design, and prototyping.",
    skills: ["Figma", "UX Research", "Prototyping", "Design Systems"],
    color: "primary" as const,
  },
  {
    title: "Full Stack Developer",
    confidence: 82,
    salary: "₹8–30 LPA",
    growth: "+20%",
    demand: "High",
    description: "Build end-to-end web applications with modern frameworks and cloud services.",
    skills: ["React", "Node.js", "Databases", "Cloud"],
    color: "accent" as const,
  },
  {
    title: "Biotech Researcher",
    confidence: 74,
    salary: "₹6–22 LPA",
    growth: "+18%",
    demand: "Medium",
    description: "Research and develop biological solutions for healthcare, agriculture, and industry.",
    skills: ["Biology", "Lab Skills", "Data Analysis", "Research Methods"],
    color: "primary" as const,
  },
];

const skillRadarData = [
  { skill: "Technical", you: 85, required: 90 },
  { skill: "Analytical", you: 78, required: 85 },
  { skill: "Creative", you: 72, required: 60 },
  { skill: "Communication", you: 65, required: 70 },
  { skill: "Leadership", you: 60, required: 55 },
  { skill: "Empathy", you: 80, required: 50 },
];

const demandForecast = [
  { year: "2024", AI: 85, Data: 75, Design: 60, Dev: 70 },
  { year: "2025", AI: 92, Data: 80, Design: 65, Dev: 72 },
  { year: "2026", AI: 98, Data: 88, Design: 72, Dev: 75 },
  { year: "2027", AI: 105, Data: 95, Design: 78, Dev: 78 },
  { year: "2028", AI: 115, Data: 100, Design: 85, Dev: 80 },
];

const Results = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4"
        >
          <div>
            <Link to="/assessment">
              <Button variant="ghost" size="sm" className="mb-2">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Retake Assessment
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Your Career <span className="text-gradient-primary">Recommendations</span>
            </h1>
            <p className="text-muted-foreground mt-2">
              Based on your interests, skills, and market analysis
            </p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </motion.div>

        {/* Top Careers */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Top 5 Career Matches</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {careers.map((career, i) => (
              <CareerCard key={career.title} {...career} rank={i + 1} delay={i * 0.1} />
            ))}
          </div>
        </section>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-14">
          {/* Skill Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gradient-card rounded-xl border border-border/50 shadow-card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Skill Gap Analysis</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillRadarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Your Skills"
                  dataKey="you"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Radar
                  name="Required"
                  dataKey="required"
                  stroke="hsl(var(--accent))"
                  fill="hsl(var(--accent))"
                  fillOpacity={0.1}
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Your Skills</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="text-muted-foreground">Required</span>
              </div>
            </div>
          </motion.div>

          {/* Demand Forecast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gradient-card rounded-xl border border-border/50 shadow-card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-semibold text-foreground">Demand Forecast (2024–2028)</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={demandForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Bar dataKey="AI" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Data" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Design" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Roadmap */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Your Career Roadmap — AI/ML Engineer</h2>
          </div>
          <RoadmapTimeline />
        </section>
      </div>
    </div>
  );
};

export default Results;
