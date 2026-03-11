"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  BarChart3,
  Building2,
  Users,
  Cpu,
  Target,
  Shield,
  Loader2
} from "lucide-react";

const questions = [
  {
    id: 1,
    category: "Organization",
    icon: Building2,
    question: "What is the size of your organization?",
    options: [
      { value: "small", label: "1-50 employees", score: 1 },
      { value: "medium", label: "51-500 employees", score: 2 },
      { value: "large", label: "501-5000 employees", score: 3 },
      { value: "enterprise", label: "5000+ employees", score: 4 }
    ]
  },
  {
    id: 2,
    category: "AI Maturity",
    icon: Cpu,
    question: "What best describes your current AI adoption level?",
    options: [
      { value: "exploring", label: "Just exploring AI possibilities", score: 1 },
      { value: "piloting", label: "Running pilot projects", score: 2 },
      { value: "scaling", label: "Scaling successful pilots", score: 3 },
      { value: "optimizing", label: "Optimizing enterprise-wide AI", score: 4 }
    ]
  },
  {
    id: 3,
    category: "Strategy",
    icon: Target,
    question: "Do you have a documented AI strategy?",
    options: [
      { value: "none", label: "No formal strategy", score: 1 },
      { value: "informal", label: "Informal discussions only", score: 2 },
      { value: "documented", label: "Documented but not implemented", score: 3 },
      { value: "active", label: "Active strategy with KPIs", score: 4 }
    ]
  },
  {
    id: 4,
    category: "Team",
    icon: Users,
    question: "What AI expertise exists in your organization?",
    options: [
      { value: "none", label: "No dedicated AI expertise", score: 1 },
      { value: "limited", label: "Some technical staff with AI skills", score: 2 },
      { value: "team", label: "Dedicated AI/ML team", score: 3 },
      { value: "center", label: "AI Center of Excellence", score: 4 }
    ]
  },
  {
    id: 5,
    category: "Governance",
    icon: Shield,
    question: "How do you manage AI governance and ethics?",
    options: [
      { value: "none", label: "No governance framework", score: 1 },
      { value: "basic", label: "Basic policies in place", score: 2 },
      { value: "formal", label: "Formal governance committee", score: 3 },
      { value: "mature", label: "Mature framework with audits", score: 4 }
    ]
  }
];

function getScoreCategory(score) {
  const maxScore = questions.length * 4;
  const percentage = (score / maxScore) * 100;

  if (percentage < 25) return { level: "Beginner", color: "#ef4444", advice: "You are at the early stages of your AI journey. Focus on building foundational knowledge and identifying quick-win opportunities." };
  if (percentage < 50) return { level: "Developing", color: "#f59e0b", advice: "You have started your AI journey but need a clearer strategy and stronger capabilities to scale effectively." };
  if (percentage < 75) return { level: "Advancing", color: "#7c3aed", advice: "You have solid AI foundations. Focus on scaling successful initiatives and building organizational AI fluency." };
  return { level: "Leading", color: "#10b981", advice: "You are an AI leader in your industry. Focus on optimization, innovation, and maintaining competitive advantage." };
}

export default function AssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [contactInfo, setContactInfo] = useState({ name: "", email: "", company: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  const handleAnswer = (questionId, option) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowContactForm(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Assessment submitted:", { answers, contactInfo });
    setIsSubmitting(false);
    setShowResults(true);
  };

  const totalScore = Object.values(answers).reduce((sum, opt) => sum + (opt?.score || 0), 0);
  const scoreCategory = getScoreCategory(totalScore);
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const currentQ = questions[currentQuestion];
  const CurrentIcon = currentQ?.icon;

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {!showResults && !showContactForm && (
            <>
              {/* Header */}
              <ScrollReveal>
                <div className="text-center mb-12">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
                    <BarChart3 className="w-4 h-4" />
                    AI Readiness Assessment
                  </span>
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Discover Your AI Maturity Level
                  </h1>
                  <p className="text-[#a1a1aa]">
                    Answer 5 quick questions to get your personalized AI readiness score and recommendations.
                  </p>
                </div>
              </ScrollReveal>

              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-[#a1a1aa] mb-2">
                  <span>Question {currentQuestion + 1} of {questions.length}</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-[#0a0a1a] border border-white/10 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center">
                    <CurrentIcon className="w-5 h-5 text-[#a78bfa]" />
                  </div>
                  <span className="text-sm text-[#a1a1aa]">{currentQ.category}</span>
                </div>

                <h2 className="text-xl md:text-2xl font-semibold text-white mb-6">
                  {currentQ.question}
                </h2>

                <div className="space-y-3">
                  {currentQ.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(currentQ.id, option)}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        answers[currentQ.id]?.value === option.value
                          ? "bg-[#7c3aed]/20 border-2 border-[#7c3aed]"
                          : "bg-white/5 border-2 border-transparent hover:border-white/20"
                      }`}
                    >
                      <span className={answers[currentQ.id]?.value === option.value ? "text-white" : "text-[#a1a1aa]"}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrev}
                    disabled={currentQuestion === 0}
                    className="flex items-center gap-2 text-[#a1a1aa] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </button>

                  <MagneticButton
                    variant="primary"
                    onClick={handleNext}
                    disabled={!answers[currentQ.id]}
                  >
                    {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
                    <ArrowRight className="inline-block ml-2 w-4 h-4" />
                  </MagneticButton>
                </div>
              </motion.div>
            </>
          )}

          {/* Contact Form */}
          {showContactForm && !showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0a0a1a] border border-white/10 rounded-2xl p-8"
            >
              <div className="text-center mb-8">
                <CheckCircle2 className="w-12 h-12 text-[#7c3aed] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Almost Done!</h2>
                <p className="text-[#a1a1aa]">
                  Enter your details to receive your personalized AI readiness report.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-[#a1a1aa] mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a1a1aa] mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a1a1aa] mb-2">Company</label>
                  <input
                    type="text"
                    value={contactInfo.company}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed]"
                    placeholder="Your company"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  variant="gold"
                  size="large"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="inline-block w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Get My Results
                      <ArrowRight className="inline-block ml-2 w-5 h-5" />
                    </>
                  )}
                </MagneticButton>
              </form>
            </motion.div>
          )}

          {/* Results */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="bg-[#0a0a1a] border border-white/10 rounded-2xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-6">Your AI Readiness Score</h2>

                {/* Score circle */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke={scoreCategory.color}
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: "0 553" }}
                      animate={{ strokeDasharray: `${(totalScore / (questions.length * 4)) * 553} 553` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="text-4xl font-bold text-white"
                    >
                      {totalScore}/{questions.length * 4}
                    </motion.span>
                    <span className="text-[#a1a1aa]">points</span>
                  </div>
                </div>

                <div
                  className="inline-block px-6 py-2 rounded-full text-white font-semibold mb-4"
                  style={{ backgroundColor: scoreCategory.color }}
                >
                  {scoreCategory.level}
                </div>

                <p className="text-[#a1a1aa] max-w-lg mx-auto mb-8">
                  {scoreCategory.advice}
                </p>

                <div className="border-t border-white/10 pt-8">
                  <h3 className="text-lg font-semibold text-white mb-4">Ready to Accelerate Your AI Journey?</h3>
                  <p className="text-[#a1a1aa] mb-6">
                    Schedule a free consultation to discuss your results and get a customized action plan.
                  </p>
                  <MagneticButton
                    variant="primary"
                    size="large"
                    onClick={() => window.location.href = "/contact"}
                  >
                    Schedule Free Consultation
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
