import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Radar, 
  CheckCircle, 
  TrendingUp, 
  Zap, 
  Clock, 
  Users, 
  Search,
  Filter,
  Send,
  Star,
  ArrowRight,
  Twitter,
  Linkedin,
  MessageCircle,
  Mail,
  ChevronDown,
  ChevronUp,
  TrendingUpIcon,
  Award,
  Target,
  Sparkles,
  BarChart3,
  Database,
  Layers,
  Plus,
  Minus
} from "lucide-react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

// Floating Icons Component
const FloatingIcon = ({ icon: Icon, delay, radius, duration }) => {
  return (
    <motion.div
      className="absolute"
      animate={{
        x: [
          Math.cos(0) * radius,
          Math.cos(Math.PI / 2) * radius,
          Math.cos(Math.PI) * radius,
          Math.cos(3 * Math.PI / 2) * radius,
          Math.cos(2 * Math.PI) * radius,
        ],
        y: [
          Math.sin(0) * radius,
          Math.sin(Math.PI / 2) * radius,
          Math.sin(Math.PI) * radius,
          Math.sin(3 * Math.PI / 2) * radius,
          Math.sin(2 * Math.PI) * radius,
        ],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
      }}
    >
      <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 flex items-center justify-center shadow-lg">
        <Icon className="w-5 h-5 text-orange-400" />
      </div>
    </motion.div>
  );
};

// Radar Scanner Animation
const RadarScanner = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        className="absolute w-126 h-126 rounded-full border-1 border-orange-500/20"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full border-2 border-orange-500/30"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, rgba(255, 122, 0, 0.3) 60deg, transparent 120deg)",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

// Hero Section Component
const HeroSection = ({ scrollToForm }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: "error", message: "Please enter a valid email" });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(
        `https://n8n.srv1010179.hstgr.cloud/webhook/v2/saas-radar?query=${encodeURIComponent(email)}`,
        { method: "POST", headers: { "Content-Type": "application/json" } }
      );

      if (response.ok) {
        setStatus({ type: "success", message: "🎉 Check your inbox!" });
        setEmail("");
      } else {
        setStatus({ type: "error", message: "Something went wrong" });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Failed to connect" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-white">
      <RadarScanner />
      
      {/* Floating SaaS Icons */}
      <div className="absolute inset-0 flex items-center justify-center">
        <FloatingIcon icon={Database} delay={0} radius={200} duration={20} />
        <FloatingIcon icon={Layers} delay={5} radius={250} duration={25} />
        <FloatingIcon icon={BarChart3} delay={10} radius={220} duration={22} />
        <FloatingIcon icon={Zap} delay={15} radius={240} duration={24} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge className="mb-6 bg-gradient-to-r from-orange-500/10 to-orange-600/10 backdrop-blur-sm text-orange-600 border border-orange-500/20 px-4 py-2 text-sm font-medium">
            <Sparkles className="w-4 h-4 mr-2" />
            Curated by Industry Experts
          </Badge>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-black mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="bg-gradient-to-r from-gray-900 via-orange-600 to-gray-900 bg-clip-text text-transparent">
            Discover the Next Big SaaS
          </span>
          <br />
          <span className="text-orange-600">Before Everyone Else</span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Join <span className="font-bold text-orange-600">5,000+ founders</span> getting 10 fresh, expert-validated SaaS ideas weekly — curated from real founder communities.
        </motion.p>

        {/* Glassmorphic Email Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-md mx-auto mb-6"
        >
          <form onSubmit={handleQuickSubmit} className="relative">
            <div className="bg-white/60 backdrop-blur-xl rounded-full p-2 shadow-2xl border border-orange-200/50">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 px-6 text-gray-900 placeholder:text-gray-500"
                  disabled={isSubmitting}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-full px-8 shadow-lg"
                >
                  {isSubmitting ? "..." : "Join Free"}
                </Button>
              </div>
            </div>
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-3 text-sm font-medium ${
                  status.type === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {status.message}
              </motion.div>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button
            variant="ghost"
            className="text-orange-600 hover:text-orange-700 hover:bg-transparent group"
          >
            View Sample Issue
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500"
        >
          <span className="font-medium">Sourced from:</span>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-white/50 backdrop-blur-sm">
              <MessageCircle className="w-3 h-3 mr-1 text-orange-500" />
              Reddit
            </Badge>
            <Badge variant="outline" className="bg-white/50 backdrop-blur-sm">
              <TrendingUp className="w-3 h-3 mr-1 text-orange-500" />
              Product Hunt
            </Badge>
            <Badge variant="outline" className="bg-white/50 backdrop-blur-sm">
              <Users className="w-3 h-3 mr-1 text-orange-500" />
              Indie Hackers
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Interactive Benefits Section
const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState(null);

  const benefits = [
    {
      icon: Award,
      title: "Expert-Validated Insights",
      description: "Each idea is curated and validated by industry experts for real potential.",
      hoverContent: "Validation Score: 8.5/10",
      color: "from-orange-500 to-orange-600",
      hoverIcon: BarChart3
    },
    {
      icon: Users,
      title: "Community-Powered Discovery",
      description: "Ideas sourced from real founders discussing genuine problems.",
      hoverContent: "Sources: Reddit • IH • PH",
      color: "from-orange-600 to-orange-700",
      hoverIcon: MessageCircle
    },
    {
      icon: Clock,
      title: "Save Hours Weekly",
      description: "Stop doom-scrolling — get curated insights delivered to your inbox.",
      hoverContent: "Average Time Saved: 5hrs/week",
      color: "from-orange-500 to-orange-600",
      hoverIcon: TrendingUpIcon
    },
    {
      icon: Target,
      title: "Early-Mover Edge",
      description: "Be the first to act on emerging SaaS trends before they blow up.",
      hoverContent: "Beat 99% of founders",
      color: "from-orange-600 to-orange-700",
      hoverIcon: Zap
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
            Why <span className="text-orange-600">5,000+</span> Founders Trust Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert-validated opportunities delivered to your inbox every week
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Card className="relative h-full border-none bg-gradient-to-br from-gray-50 to-orange-50/30 hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-600/0 group-hover:from-orange-500/5 group-hover:to-orange-600/10 transition-all duration-500" />
                
                <CardContent className="relative p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {benefit.description}
                  </p>

                  <AnimatePresence>
                    {hoveredCard === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 mt-4 text-orange-600 font-semibold"
                      >
                        <benefit.hoverIcon className="w-5 h-5" />
                        <span>{benefit.hoverContent}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: Search,
      title: "Collect",
      description: "AI scans startup communities daily",
      detail: "Monitoring 100+ sources"
    },
    {
      icon: Filter,
      title: "Curate & Validate",
      description: "Ideas scored and validated by industry experts",
      detail: "Expert validation process"
    },
    {
      icon: Send,
      title: "Deliver",
      description: "Top 10 ideas delivered every Friday",
      detail: "Straight to your inbox"
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
      {/* Gradient background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,122,0,0.05),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
            How It <span className="text-orange-600">Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From discovery to your inbox — expertly curated every week
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Dynamic gradient line */}
          <div className="hidden md:block absolute top-32 left-0 right-0 h-1 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="relative bg-white/80 backdrop-blur-xl border-none shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center group">
                  <motion.div
                    className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500"
                    whileHover={{ scale: 1.1, rotate: 6 }}
                  >
                    <step.icon className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg">
                    {index + 1}
                  </div>
                  
                  <h3 className="text-2xl font-black mb-4 text-gray-900">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-3">
                    {step.description}
                  </p>
                  
                  <Badge className="bg-orange-100 text-orange-600 border-none">
                    {step.detail}
                  </Badge>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button 
            variant="outline"
            size="lg"
            className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg rounded-full group"
          >
            View a Sample Issue
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

// Testimonial Carousel
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "This newsletter helped me launch my SaaS side project.",
      author: "Alex",
      role: "Indie Maker",
      avatar: "A",
      rating: 5
    },
    {
      quote: "Every issue feels like a goldmine of startup inspiration.",
      author: "Rina",
      role: "Product Developer",
      avatar: "R",
      rating: 5
    },
    {
      quote: "Finally a newsletter that saves me time and sparks real ideas.",
      author: "Sam",
      role: "Growth Hacker",
      avatar: "S",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section ref={ref} className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
            Loved by <span className="text-orange-600">Founders</span>
          </h2>
          <p className="text-xl text-gray-600">
            See what our community has to say
          </p>
        </motion.div>

        <div className="relative h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, rotateY: -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, rotateY: 15 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Card className="h-full bg-gradient-to-br from-orange-50 to-white border-none shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <CardContent className="p-12 flex flex-col justify-center h-full">
                  <div className="flex mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  
                  <p className="text-2xl md:text-3xl text-gray-700 mb-8 leading-relaxed font-medium italic">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-2xl mr-4 shadow-lg">
                      {testimonials[currentIndex].avatar}
                    </div>
                    <div>
                      <p className="font-bold text-xl text-gray-900">
                        {testimonials[currentIndex].author}
                      </p>
                      <p className="text-gray-600">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                    <Badge className="ml-auto bg-orange-100 text-orange-600 border-none">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-orange-600 w-8" 
                    : "bg-orange-200 hover:bg-orange-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Confetti Effect Component
const Confetti = () => {
  const colors = ["#FF7A00", "#FFB347", "#FF6B00", "#FFA500"];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: `${Math.random() * 100}%`,
            top: "-10px",
          }}
          animate={{
            y: [0, window.innerHeight + 100],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            ease: "easeOut",
            delay: Math.random() * 0.5,
          }}
        />
      ))}
    </div>
  );
};

// Signup CTA Section
const SignupCTASection = ({ formRef }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: "error", message: "Please enter a valid email address" });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(
        `https://n8n.srv1010179.hstgr.cloud/webhook/v2/saas-radar?query=${encodeURIComponent(email)}`,
        { method: "POST", headers: { "Content-Type": "application/json" } }
      );

      if (response.ok) {
        setStatus({ 
          type: "success", 
          message: "🎉 You're in! Check your inbox for your first issue." 
        });
        setEmail("");
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      } else {
        setStatus({ type: "error", message: "Something went wrong. Please try again." });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Failed to connect. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={formRef} className="py-32 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 relative overflow-hidden">
      {showConfetti && <Confetti />}
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <motion.div 
          className="absolute -top-20 -left-20 w-96 h-96 bg-white rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-white rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
            Ready to Catch Your Next SaaS Wave?
          </h2>
          <p className="text-2xl text-orange-100">
            Subscribe now and get this Friday's expert-validated issue — free.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-3 shadow-2xl border border-white/20 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white border-none focus-visible:ring-2 focus-visible:ring-white px-6 py-6 text-lg rounded-2xl"
                disabled={isSubmitting}
              />
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-2xl shadow-lg whitespace-nowrap group"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Joining...
                  </>
                ) : (
                  <>
                    Join the Weekly List
                    <Mail className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`p-6 rounded-2xl text-center font-medium text-lg ${
                  status.type === "success" 
                    ? "bg-white text-green-700" 
                    : "bg-white text-red-600"
                }`}
              >
                {status.message}
              </motion.div>
            )}
          </AnimatePresence>

          {!status && (
            <p className="text-center text-orange-100 text-sm">
              No spam. Unsubscribe anytime.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
};

// FAQ Accordion Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How are the SaaS ideas validated?",
      answer: "Each idea goes through a rigorous validation process by our team of industry experts. We analyze market trends, competitor landscape, founder discussions, and real-world demand signals before including any idea in our newsletter."
    },
    {
      question: "Is the newsletter really free?",
      answer: "Yes! Micro-SaaS Weekly is completely free. We believe in empowering founders with valuable insights without any barriers. No credit card required, no hidden fees."
    },
    {
      question: "Can I unsubscribe anytime?",
      answer: "Absolutely. We respect your inbox. You can unsubscribe with a single click at any time from any email we send. No questions asked."
    },
    {
      question: "Do you include startup metrics?",
      answer: "Yes! Where available, we include relevant metrics like market size, competition level, estimated build time, and potential revenue models to help you evaluate each opportunity."
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
            Frequently Asked <span className="text-orange-600">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full text-left p-6 flex justify-between items-center group"
                >
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <Minus className="w-6 h-6 text-orange-600" />
                    ) : (
                      <Plus className="w-6 h-6 text-gray-400 group-hover:text-orange-600 transition-colors" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 relative overflow-hidden">
      {/* Gradient line separator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Radar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Micro-SaaS Weekly
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Expert-validated SaaS opportunities, delivered to your inbox every Friday.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-orange-400 transition-colors">
                About Us
              </a>
              <a href="#" className="block text-gray-400 hover:text-orange-400 transition-colors">
                Sample Issue
              </a>
              <a href="#" className="block text-gray-400 hover:text-orange-400 transition-colors">
                Contact
              </a>
              <a href="#" className="block text-gray-400 hover:text-orange-400 transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Connect With Us</h4>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 rounded-xl flex items-center justify-center transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 rounded-xl flex items-center justify-center transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 rounded-xl flex items-center justify-center transition-all duration-300 group"
              >
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm mb-2">
            © 2025 Micro-SaaS Weekly. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
            Made with <span className="text-orange-500">❤️</span> for Founders
          </p>
        </div>
      </div>
    </footer>
  );
};

// Sticky Header Component
const StickyHeader = ({ scrollToForm }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
            <Radar className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-xl text-gray-900">Micro-SaaS Weekly</span>
        </div>

        <Button
          onClick={scrollToForm}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-full shadow-md group"
        >
          Subscribe Free
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </motion.header>
  );
};

// Main Landing Page Component
export default function Landing() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader scrollToForm={scrollToForm} />
      <HeroSection scrollToForm={scrollToForm} />
      <BenefitsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <SignupCTASection formRef={formRef} />
      <FAQSection />
      <Footer />
    </div>
  );
}