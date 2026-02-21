import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Palette,
  Code,
  Heart,
  Globe,
  Music,
  Calculator,
  Microscope,
  PenTool,
  Users,
  Briefcase,
  Lightbulb,
} from "lucide-react";

const questions = [
  {
    id: 1,
    category: "Interests",
    question: "Which activities excite you the most?",
    options: [
      { label: "Coding & Technology", icon: Code, value: "tech" },
      { label: "Art & Design", icon: Palette, value: "creative" },
      { label: "Science & Research", icon: Microscope, value: "science" },
      { label: "Writing & Communication", icon: PenTool, value: "communication" },
      { label: "Music & Performance", icon: Music, value: "arts" },
      { label: "Math & Problem Solving", icon: Calculator, value: "analytical" },
    ],
    multi: true,
  },
  {
    id: 2,
    category: "Skills",
    question: "What are you naturally good at?",
    options: [
      { label: "Logical Thinking", icon: Lightbulb, value: "logical" },
      { label: "Creativity", icon: Palette, value: "creative" },
      { label: "Leadership", icon: Users, value: "leadership" },
      { label: "Communication", icon: Globe, value: "communication" },
      { label: "Technical Skills", icon: Code, value: "technical" },
      { label: "Empathy & Care", icon: Heart, value: "empathy" },
    ],
    multi: true,
  },
  {
    id: 3,
    category: "Education",
    question: "What's your current education level?",
    options: [
      { label: "Class 8–10", icon: BookOpen, value: "middle" },
      { label: "Class 11–12", icon: BookOpen, value: "high" },
      { label: "Undergraduate", icon: GraduationIcon, value: "ug" },
      { label: "Postgraduate", icon: GraduationIcon, value: "pg" },
    ],
    multi: false,
  },
  {
    id: 4,
    category: "Personality",
    question: "How would you describe your work style?",
    options: [
      { label: "I love working in teams", icon: Users, value: "collaborative" },
      { label: "I prefer working alone", icon: Lightbulb, value: "independent" },
      { label: "I like leading projects", icon: Briefcase, value: "leader" },
      { label: "I enjoy mentoring others", icon: Heart, value: "mentor" },
    ],
    multi: false,
  },
  {
    id: 5,
    category: "Goals",
    question: "What matters most in your future career?",
    options: [
      { label: "High Salary", icon: Calculator, value: "salary" },
      { label: "Making an Impact", icon: Globe, value: "impact" },
      { label: "Work-Life Balance", icon: Heart, value: "balance" },
      { label: "Innovation & Growth", icon: Lightbulb, value: "growth" },
    ],
    multi: false,
  },
];

function GraduationIcon(props: any) {
  return <BookOpen {...props} />;
}

const Assessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});

  const question = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const selected = answers[question.id] || [];

  const toggleOption = (value: string) => {
    if (question.multi) {
      setAnswers((prev) => ({
        ...prev,
        [question.id]: selected.includes(value)
          ? selected.filter((v) => v !== value)
          : [...selected, value],
      }));
    } else {
      setAnswers((prev) => ({ ...prev, [question.id]: [value] }));
    }
  };

  const canProceed = selected.length > 0;

  const next = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      navigate("/results", { state: { answers } });
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16 max-w-2xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">{question.category}</span>
            <span className="text-sm text-muted-foreground">
              {currentStep + 1} / {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {question.question}
            </h2>
            <p className="text-muted-foreground mb-8">
              {question.multi ? "Select all that apply" : "Choose one option"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {question.options.map((option) => {
                const isSelected = selected.includes(option.value);
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleOption(option.value)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-glow"
                        : "border-border hover:border-primary/30 bg-card"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? "gradient-primary" : "bg-muted"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          isSelected ? "text-primary-foreground" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <span
                      className={`font-medium ${
                        isSelected ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {option.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-10">
          <Button
            variant="ghost"
            onClick={prev}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>

          <Button
            variant={currentStep === questions.length - 1 ? "accent" : "default"}
            onClick={next}
            disabled={!canProceed}
          >
            {currentStep === questions.length - 1 ? (
              <>
                <Sparkles className="w-4 h-4 mr-1" />
                Get Results
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
