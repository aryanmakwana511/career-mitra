import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

interface CareerCardProps {
  title: string;
  confidence: number;
  salary: string;
  growth: string;
  demand: string;
  description: string;
  skills: string[];
  color: "primary" | "accent";
  rank: number;
  delay?: number;
}

const CareerCard = ({
  title,
  confidence,
  salary,
  growth,
  demand,
  description,
  skills,
  color,
  rank,
  delay = 0,
}: CareerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="gradient-card rounded-xl border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 p-6 relative overflow-hidden"
    >
      {/* Rank badge */}
      <div
        className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
          color === "primary"
            ? "gradient-primary text-primary-foreground"
            : "gradient-accent text-accent-foreground"
        }`}
      >
        #{rank}
      </div>

      <h3 className="text-lg font-bold text-foreground mb-1 pr-10">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      {/* Confidence bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-muted-foreground">Confidence</span>
          <span className="font-semibold text-foreground">{confidence}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full ${color === "primary" ? "gradient-primary" : "gradient-accent"}`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div>
          <p className="text-muted-foreground">Salary Range</p>
          <p className="font-semibold text-foreground">{salary}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Growth</p>
          <p className="font-semibold text-foreground flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-primary" />
            {growth}
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
};

export default CareerCard;
