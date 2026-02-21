import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

const milestones = [
  {
    year: "Year 1–2",
    title: "Foundation",
    items: ["Learn Python & Statistics", "Complete Math foundations", "Build first ML projects"],
    completed: true,
  },
  {
    year: "Year 2–3",
    title: "Core Skills",
    items: ["Master TensorFlow/PyTorch", "Study deep learning", "Kaggle competitions"],
    completed: false,
  },
  {
    year: "Year 3–5",
    title: "Specialization",
    items: ["Choose NLP/CV/RL focus", "Research internship", "Publish first paper"],
    completed: false,
  },
  {
    year: "Year 5–7",
    title: "Industry Entry",
    items: ["Junior ML Engineer role", "Work on production models", "Get AWS/GCP certified"],
    completed: false,
  },
  {
    year: "Year 7–10",
    title: "Senior Role",
    items: ["Lead ML projects", "Mentor juniors", "₹25–40 LPA salary range"],
    completed: false,
  },
];

const RoadmapTimeline = () => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-border md:left-1/2 md:-translate-x-px" />

      <div className="space-y-8">
        {milestones.map((milestone, i) => (
          <motion.div
            key={milestone.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative flex items-start gap-4 md:gap-0 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Dot */}
            <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10">
              {milestone.completed ? (
                <CheckCircle2 className="w-6 h-6 text-primary fill-primary/20" />
              ) : (
                <Circle className="w-6 h-6 text-muted-foreground" />
              )}
            </div>

            {/* Content */}
            <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
              <div className="gradient-card rounded-xl border border-border/50 shadow-card p-5">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {milestone.year}
                </span>
                <h4 className="text-base font-bold text-foreground mt-1 mb-2">{milestone.title}</h4>
                <ul className={`space-y-1 text-sm text-muted-foreground ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  {milestone.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Spacer for other side */}
            <div className="hidden md:block md:w-1/2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapTimeline;
