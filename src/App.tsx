/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Users, 
  Target, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter,
  Award,
  Zap,
  Shield,
  Heart,
  Calendar,
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Calculator
} from 'lucide-react';

// --- Types ---
interface Program {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

interface CounterProps {
  end: number;
  label: string;
  suffix?: string;
}

// --- Data ---
const PROGRAMS: Program[] = [
  {
    title: "Weight Loss Training",
    description: "Personalized cardio and nutritional guidance to shed fat efficiently.",
    icon: <Zap className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1518611012118-2960c8bac4b4?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Muscle Building",
    description: "High-intensity strength routines designed for maximum hypertrophy.",
    icon: <Dumbbell className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Strength Training",
    description: "Master the fundamental lifts and push your absolute strength limits.",
    icon: <Award className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Functional Fitness",
    description: "Mobile, agile, and prepared for real-world physical challenges.",
    icon: <Target className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop"
  }
];

const WHY_US = [
  { icon: <Dumbbell />, title: "Premium Equipment", text: "Top-tier machines from Hammer Strength and Life Fitness." },
  { icon: <Heart />, title: "Personal Training", text: "Expert coaches dedicated to your specific fitness goals." },
  { icon: <Users />, title: "Friendly Community", text: "Join a tribe of athletes who push and motivate each other." },
  { icon: <Shield />, title: "Clean Facility", text: "Pristine environment with 24/7 sanitation standards." }
];

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: "Starter Plan",
    price: "49",
    features: ["Access to Gym Floor", "Locker Room Access", "Free WiFi", "1 Personal Training Session"]
  },
  {
    id: 'standard',
    name: "Standard Plan",
    price: "79",
    features: ["Everything in Starter", "Group Classes Included", "Priority Support", "Diet Consultation"],
    popular: true
  },
  {
    id: 'premium',
    name: "Premium Plan",
    price: "129",
    features: ["Everything in Standard", "Unlimited Personal Training", "Massage Therapy", "Nutrition Plans"]
  }
];

const TESTIMONIALS = [
  { name: "John Miller", text: "The best gym in Keller. No ego, just results. The atmosphere is unmatched.", rating: 5 },
  { name: "Sarah Jenkins", text: "I lost 20lbs in 3 months thanks to the personal training programs here. Highly recommend!", rating: 5 },
  { name: "Michael Ross", text: "Amazing facility and top-notch equipment. I travel 20 mins just to train here.", rating: 5 }
];

const FAQS = [
  { q: "What are your opening hours?", a: "We are open Monday to Friday from 5 AM to 11 PM, and weekends from 7 AM to 9 PM." },
  { q: "Do you offer student discounts?", a: "Yes, we have special rates for students and first responders. Please visit us with a valid ID." },
  { q: "Can I cancel my membership anytime?", a: "Our standard and premium plans offer flexible month-to-month options with 30 days notice." },
  { q: "Is personal training expensive?", a: "We offer various packages to fit different budgets, starting from single sessions to monthly bundles." }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/95 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Dumbbell className="w-8 h-8 text-primary" />
          <span className="font-display font-bold text-2xl tracking-tight">QUADS <span className="text-primary text-sm align-top leading-none">TX</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-display font-medium text-sm uppercase tracking-widest text-white/70">
          {['About', 'Programs', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors">{item}</a>
          ))}
          <button className="btn-premium">Join Now</button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-bg z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['About', 'Programs', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)}
                className="font-display font-bold text-3xl uppercase tracking-tighter"
              >
                {item}
              </a>
            ))}
            <button className="btn-premium text-lg px-12 py-4">Join Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Counter: React.FC<CounterProps> = ({ end, label, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 2000, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end]);

  return (
    <div className="text-center">
      <div className="font-display font-bold text-4xl md:text-5xl text-primary mb-1">
        {count}{suffix}
      </div>
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">{label}</div>
    </div>
  );
};

const BmiCalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w && h) {
      setBmi(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  return (
    <section className="py-24 px-6 bg-accent/30 rounded-3xl max-w-7xl mx-auto my-12 border border-white/5 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] -z-10" />
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl mb-6 leading-none">CALCULATE <br /><span className="text-primary italic">YOUR POTENTIAL</span></h2>
          <p className="text-white/60 mb-8 max-w-md">BMI is a useful measurement for most people over 18 years old. However, it is only an estimate and it doesn't take into account age, ethnicity, gender and body composition.</p>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="number" 
              placeholder="Weight (kg)" 
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="bg-white/5 border border-white/10 px-6 py-4 rounded-none focus:outline-none focus:border-primary transition-colors"
            />
            <input 
              type="number" 
              placeholder="Height (cm)" 
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="bg-white/5 border border-white/10 px-6 py-4 rounded-none focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <button 
            onClick={calculate}
            className="mt-6 w-full btn-premium flex items-center justify-center gap-2"
          >
            Calculate Now <Calculator className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center p-8 glass rounded-none">
          {bmi ? (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
              <span className="font-mono text-sm uppercase tracking-widest text-primary mb-2 block">Your BMI Result</span>
              <div className="text-7xl font-display font-bold mb-4">{bmi}</div>
              <div className="font-medium text-xl">
                {bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy Weight" : bmi < 30 ? "Overweight" : "Obese"}
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-white/40 italic">Enter your weight and height to see your BMI result.</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg selection:bg-primary selection:text-black">
      <Navbar />

      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-bg via-transparent to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-bg/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">4.7 Star Rated Local Gym in Keller, Texas</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-6 tracking-tighter">
              BUILD STRENGTH. <br />
              <span className="text-primary italic">TRANSFORM LIFE.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
              Train at Quads Gym Texas with top equipment, motivating atmosphere, expert support, and results-driven fitness programs.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="btn-premium w-full sm:w-auto px-10">Start Membership</button>
              <button className="w-full sm:w-auto px-8 py-3 uppercase font-display font-medium tracking-widest bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">Book Free Tour</button>
            </div>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
              <Counter end={500} label="Happy Members" suffix="+" />
              <Counter end={150} label="Equipment Units" suffix="+" />
              <Counter end={12} label="Expert Coaches" />
              <Counter end={4} label="Years Experience" suffix=".7" />
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">Scroll</span>
          <div className="w-[1px] h-10 bg-linear-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square glass p-4 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=2070&auto=format&fit=crop" 
                  alt="Lifting" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 -z-10 blur-[80px]" />
              <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-40 h-40 border border-primary/20 border-dashed rounded-full animate-spin-slow" />
            </div>
            
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-6xl mb-8 leading-none">THE SPACE WHERE <br /> <span className="text-primary italic">CHAMPIONS ARE BORN.</span></h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Quads Gym Texas is built for people who want real progress. Whether you are starting your fitness journey or pushing elite performance, our gym provides the space, equipment, and motivation to help you succeed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_US.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-none bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-bold uppercase mb-1">{item.title}</h4>
                      <p className="text-white/40 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Programs Section --- */}
      <section id="programs" className="py-32 px-6 bg-accent/20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-5 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 flex flex-col items-center">
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary mb-4 block">World Class Programs</span>
            <h2 className="text-5xl md:text-7xl mb-6 relative inline-block">
              TRAIN WITH <span className="text-primary">PURPOSE.</span>
              <div className="absolute -top-12 -right-16 w-32 h-32 border border-primary/20 rounded-full -z-10 animate-pulse" />
            </h2>
            <div className="mt-4 w-24 h-1 bg-primary/30 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROGRAMS.map((program, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden aspect-[3/4] glass"
              >
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700 opacity-30 group-hover:opacity-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/40 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                    {program.icon}
                  </div>
                  <h3 className="text-2xl mb-2">{program.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {program.description}
                  </p>
                  <button className="text-primary text-xs uppercase tracking-widest font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BMI Calculator --- */}
      <BmiCalculator />

      {/* --- Membership Section --- */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary mb-4 block">Simple Pricing</span>
            <h2 className="text-5xl md:text-7xl mb-6">CHOOSE YOUR <span className="text-primary">PATH.</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative p-10 flex flex-col items-start glass rounded-none overflow-hidden ${plan.popular ? 'border-primary/50 bg-primary/5 scale-105 z-10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-8 right-[-32px] rotate-45 bg-primary text-black px-12 py-1 font-mono text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    Popular
                  </div>
                )}
                <h3 className="text-2xl mb-2 uppercase">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-primary text-2xl">$</span>
                  <span className="text-6xl font-display font-bold">{plan.price}</span>
                  <span className="text-white/40 font-mono text-xs uppercase tracking-widest ml-2">/ Per Month</span>
                </div>
                <div className="space-y-4 mb-10 w-full">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-white/70">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className={`mt-auto w-full py-4 uppercase font-display font-bold tracking-[0.2em] transition-all ${plan.popular ? 'bg-primary text-black hover:bg-white hover:text-black' : 'bg-white/5 border border-white/10 hover:border-primary hover:text-primary'}`}>
                  Join Today
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section id="testimonials" className="py-32 px-6 bg-accent/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary/20 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[1fr_2fr] gap-20 items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary mb-4 block">Success Stories</span>
              <h2 className="text-5xl mb-6 leading-none tracking-tight">HEAR FROM OUR <br /><span className="text-primary italic">ELITE SQUAD.</span></h2>
              <div className="flex items-center gap-4 mt-8">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} className="w-12 h-12 rounded-full border-2 border-bg" alt="user" />)}
                </div>
                <div className="text-sm text-white/50">Joined by 20+ athletes this week</div>
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-8 glass rounded-none relative">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, r) => <Star key={r} className="w-4 h-4 text-primary fill-primary" />)}
                  </div>
                  <p className="text-white/60 mb-6 italic leading-relaxed">"{t.text}"</p>
                  <div className="font-display font-bold uppercase tracking-widest text-sm">— {t.name}</div>
                </div>
              ))}
              <div className="p-8 border border-white/5 bg-primary/5 flex flex-col justify-center items-center text-center group cursor-pointer">
                <TrendingUp className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <div className="font-display font-bold uppercase mb-2">Join The Success</div>
                <p className="text-xs text-white/40">Start your journey today</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl text-center mb-16 underline decoration-primary decoration-4 underline-offset-[12px]">F.A.Q</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group glass rounded-none transition-all duration-300 open:bg-white/[0.08]">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-display font-bold uppercase tracking-widest text-sm flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-primary" />
                    {faq.q}
                  </span>
                  <ChevronRight className="w-4 h-4 text-white/30 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-white/50 text-sm leading-relaxed border-t border-white/5 bg-black/20">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- Location & Contact --- */}
      <section id="contact" className="py-32 px-6 bg-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl mb-8">LOCATED IN THE HEART OF <br /><span className="text-primary">KELLER, TX.</span></h2>
              <div className="space-y-8 mt-12">
                <div className="flex gap-6">
                  <div className="w-14 h-14 glass flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">Our Address</h4>
                    <p className="text-xl font-display font-medium">1495 S Main St, <br />Keller, TX 76248, USA</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 glass flex items-center justify-center text-primary flex-shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">Call Support</h4>
                    <p className="text-xl font-display font-medium">+1 817-781-7942</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 glass flex items-center justify-center text-primary flex-shrink-0">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">Open Hours</h4>
                    <p className="text-sm">Mon - Fri: 5 AM - 11 PM</p>
                    <p className="text-sm">Sat - Sun: 7 AM - 9 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <h3 className="text-2xl mb-8 uppercase tracking-tighter">Membership Enquiry</h3>
              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 focus:border-primary p-4 outline-none transition-colors" />
                  <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 focus:border-primary p-4 outline-none transition-colors" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 focus:border-primary p-4 outline-none transition-colors" />
                <select className="w-full bg-white/5 border border-white/10 focus:border-primary p-4 outline-none transition-colors appearance-none text-white/40">
                  <option>Select Program</option>
                  <option>Weight Loss</option>
                  <option>Muscle Building</option>
                  <option>Personal Coaching</option>
                </select>
                <textarea placeholder="Tell us about your fitness goals..." rows={4} className="w-full bg-white/5 border border-white/10 focus:border-primary p-4 outline-none transition-colors resize-none"></textarea>
                <button className="w-full btn-premium py-4">Send Request</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA Banner --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative overflow-hidden p-12 md:p-24 text-center">
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-20" 
              alt="bg" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 backdrop-blur-sm" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl mb-6 leading-none">READY TO BECOME <br /><span className="text-primary italic">STRONGER?</span></h2>
              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">Join Quads Gym Texas today and master your fitness journey with the best equipment in Keller.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="btn-premium px-12 py-5 text-lg">Start Today</button>
                <a href="tel:+18177817942" className="flex items-center gap-3 font-display font-bold uppercase tracking-widest hover:text-primary transition-colors">
                  <Phone className="w-5 h-5" /> +1 817-781-7942
                </a>
              </div>
            </div>
        </div>
      </section>

      {/* --- Mobile Sticky Button --- */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="w-full bg-primary text-black font-display font-bold uppercase py-4 tracking-widest shadow-2xl shadow-primary/40 active:scale-95 transition-transform flex items-center justify-center gap-3">
          Join Now <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* --- Footer --- */}
      <footer className="py-20 px-6 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Dumbbell className="w-10 h-10 text-primary" />
                <span className="font-display font-bold text-3xl">QUADS <span className="text-primary text-xs tracking-widest">TX</span></span>
              </div>
              <p className="text-white/40 max-w-xs mb-8">Serving the Keller, Texas community with passion, equipment, and results-driven programs since 2022.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-black transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-black transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-black transition-all"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#programs" className="hover:text-primary transition-colors">Training Programs</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Membership Plans</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Location & Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-widest mb-6">Visit Us</h4>
              <p className="text-white/40 text-sm leading-relaxed mb-4">
                1495 S Main St, Keller, <br />
                TX 76248, United States
              </p>
              <a href="tel:+18177817942" className="text-primary font-bold block mb-2 underline underline-offset-4">+1 817-781-7942</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 font-mono text-[10px] uppercase tracking-widest text-white/30">
            <div>Quads Gym Texas © 2026. All Rights Reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
