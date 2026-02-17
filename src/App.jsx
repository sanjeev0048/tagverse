import React, { useState, useEffect, useRef } from 'react';
import {
  Brain,
  Cpu,
  Globe,
  Zap,
  Layers,
  MessageSquare,
  ChevronRight,
  ArrowRight,
  Box,
  Code,
  Terminal,
  Activity,
  Lock,
  Menu,
  X,
  Search,
  Users,
  BarChart,
  Play,
  Minus,
  Layout,
  Image as ImageIcon,
  PenTool,
  Monitor,
  ExternalLink,
  FlaskConical,
  Database,
  ChevronLeft,
  CheckCircle2,
  Send,
  Bot,
  Briefcase
} from 'lucide-react';

/**
 * TAGVERSE.AI - CINEMATIC SYSTEM (RESTORED)
 * - Fixed: ReferenceError (useScrollReveal moved to top scope)
 * - Fixed: Interface reverted to Tagverse Dark Mode
 * - Three.js WebGL Background (Neural Wave)
 * - LUSKU Chatbot (Trained)
 * - "The First The Last" Aesthetic
 * - Added: Tech Purple Gradient to Logo
 * - Updated: Direct Service Access from Home
 */

// --- SHARED DATA ---

const SERVICES_DATA = [
  {
    id: 'brand-strategy',
    title: "Brand Strategy",
    icon: Layers,
    desc: "High-level positioning for the AI economy.",
    longDesc: "Defining your authority in a noisy market. We forge visual and narrative identities that command attention and signal premium value.",
    capabilities: ["Visual Identity Systems", "Positioning Strategy", "Narrative Design", "Market Intelligence"]
  },
  {
    id: 'motion-systems',
    title: "Motion Systems",
    icon: Activity,
    desc: "Immersive WebGL experiences and interactive storytelling.",
    longDesc: "High-fidelity motion graphics for the web. We use WebGL and GSAP to create immersive digital experiences that captivate users.",
    capabilities: ["WebGL / Three.js", "GSAP Animations", "Interactive Storytelling", "Performance Optimization"]
  },
  {
    id: 'digital-marketing',
    title: "Digital Marketing",
    icon: Globe,
    desc: "Programmatic SEO and algorithmic growth systems.",
    longDesc: "Data-driven marketing architecture. We move beyond manual campaigns to build programmatic systems that scale traffic and conversion automatically.",
    capabilities: ["Programmatic SEO", "Conversion Rate Optimization", "Automated Ad Bidding", "Performance Analytics"]
  },
  {
    id: 'product-engineering',
    title: "Product Engineering",
    icon: Code,
    desc: "Full-stack SaaS architecture and MVP development.",
    longDesc: "From zero to deployed. We architect robust, scalable SaaS platforms using modern stacks designed for high availability and rapid iteration.",
    capabilities: ["React / Next.js", "Cloud Infrastructure", "Database Architecture", "CI/CD Pipelines"]
  },
  {
    id: 'ai-agents',
    title: "AI Agents",
    icon: Users,
    desc: "Autonomous workforce deployment for support and sales.",
    longDesc: "Deploy 24/7 intelligent agents that handle customer support, lead qualification, and sales negotiation with human-like fluency.",
    capabilities: ["Natural Language Processing", "Sentiment Analysis", "Multi-channel Integration", "Autonomous Booking"]
  },
  {
    id: 'automation',
    title: "Automation Engine",
    icon: Zap,
    desc: "Self-healing workflow pipelines and API integrations.",
    longDesc: "End-to-end business process automation. We build custom pipelines that connect your disconnected software ecosystem into one fluid machine.",
    capabilities: ["Custom API Integration", "Workflow Orchestration", "Data Syncing", "Error Handling & Alerts"]
  }
];

const WORKS_DATA = [
  {
    type: 'web',
    title: "Open To Work",
    subtitle: "USA Job Portal",
    link: "#",
    video: "/src/assets/open to work.mp4",
    desc: "Scalable job market platform with advanced filtering.",
    tags: ["Portal", "Database"]
  },
  {
    type: 'web',
    title: "Deeplearning",
    subtitle: "Edutech Platform",
    link: "#",
    desc: "Educational interface for AI learning modules.",
    tags: ["LMS", "Education"]
  },
  {
    type: 'web',
    title: "City Pro Drivers",
    subtitle: "Service Platform",
    link: "#",
    video: "/src/assets/city pro.mp4",
    desc: "On-demand driver booking system with real-time tracking.",
    tags: ["SaaS", "Booking"]
  },
  {
    type: 'web',
    title: "Adroit",
    subtitle: "IoT Dashboard",
    link: "#",
    video: "/src/assets/adroit.mp4",
    desc: "Advanced IoT and automation dashboard for high-precision monitoring.",
    tags: ["IoT", "SaaS"]
  },
  {
    type: 'web',
    title: "HaveFun",
    subtitle: "Trampoline Park",
    link: "#",
    video: "/src/assets/havefun.mp4",
    desc: "Interactive booking and waivers for multi-location trampoline parks.",
    tags: ["Leisure", "Booking"]
  },
  {
    type: 'web',
    title: "Lumina",
    subtitle: "Architecture Ops",
    link: "#",
    video: "/src/assets/lumina.mp4",
    desc: "Smart control systems for enterprise architectural lighting.",
    tags: ["Control", "Smart"]
  },
  {
    type: 'web',
    title: "Mix Masters",
    subtitle: "Music Ecosystem",
    link: "#",
    video: "/src/assets/mix masters.mp4",
    desc: "Global platform for electronic music producers and masters.",
    tags: ["Music", "Social"]
  },
  {
    type: 'web',
    title: "Sage",
    subtitle: "AI Intelligence",
    link: "#",
    video: "/src/assets/sage.mp4",
    desc: "Conversational AI assistant for enterprise-grade decision making.",
    tags: ["AI", "NLP"]
  },
  {
    type: 'web',
    title: "Soora",
    subtitle: "Creative Hub",
    link: "#",
    video: "/src/assets/soora.mp4",
    desc: "Digital assets and marketplace for the modern creative professional.",
    tags: ["Design", "Marketplace"]
  },
  {
    type: 'web',
    title: "Zolo",
    subtitle: "Fintech Systems",
    link: "#",
    video: "/src/assets/zolo.mp4",
    desc: "Cloud-native financial management and payment integration system.",
    tags: ["Fintech", "App"]
  },
  {
    type: 'creative',
    title: "Flame Ent.",
    subtitle: "Visual Identity System",
    desc: "Event branding for 'Saturday Noon Show' & 'Bollywood Soirees'.",
    tags: ["Poster", "Event"]
  },
  {
    type: 'creative',
    title: "The Elephant",
    subtitle: "Campaign Visuals",
    video: "/src/assets/elephant.mov",
    desc: "Singapore to Chennai campaign & Wedding series.",
    tags: ["Campaign", "Print"]
  },
  {
    type: 'creative',
    title: "The Park",
    subtitle: "Event Promotion",
    desc: "Sunday Coffee Rave & Full Moon Party 2.0 visuals.",
    tags: ["Nightlife", "Social"]
  },
  {
    type: 'creative',
    title: "Enchanted NYE",
    subtitle: "Event Branding",
    desc: "2026 Visual Identity and stage graphics.",
    tags: ["3D", "Event"]
  },
  {
    type: 'identity',
    title: "Kaleeswari",
    subtitle: "Brand Identity",
    video: "/src/assets/kaleshwari.mp4",
    desc: "Heritage tea house brand modernization.",
    tags: ["FMCG", "Rebrand"]
  },
  {
    type: 'identity',
    title: "Stay Hiigh",
    subtitle: "Restobar Logo",
    desc: "Minimalist identity for premium lounge.",
    tags: ["Hospitality", "Identity"]
  },
  {
    type: 'identity',
    title: "Black Bridge",
    subtitle: "Corporate ID",
    desc: "Construction and architecture firm branding.",
    tags: ["Corporate", "Logo"]
  },
  {
    type: 'identity',
    title: "Chamber of Potions",
    subtitle: "Theme Identity",
    desc: "Mystical themed branding for nightlife venue.",
    tags: ["Thematic", "Logo"]
  }
];

const KNOWLEDGE_BASE = {
  "who are you": "I am LUSKU, the Tagverse Neural Interface. We are an AI-driven digital marketing and service-based IT company building systems, brands, and experiences that perform.",
  "tagverse": "Tagverse sits at the intersection of creativity, technology, and intelligence. We think like partners, not vendors.",
  "lusku_meaning": "LUSKU is an acronym for **L**aunch, **U**pgrade, **S**cale, **K**nowledge, **U**niverse. It represents our core mission: we Launch your vision, Upgrade your infrastructure, Scale your operations, and build a self-sustaining Knowledge Universe for your brand.",
  "flame": "For Flame Entertainments, we crafted a comprehensive visual identity system and event branding for properties like 'Saturday Noon Show' and 'Bollywood Soirees'.",
  "kaleeswari": "We modernized the heritage brand Kaleeswari Tea House with a refreshed brand identity that respects its legacy while appealing to new markets.",
  "elephant": "The Elephant Production: We handled campaign visuals for their Singapore to Chennai launch and wedding series.",
  "stay hiigh": "We developed the minimalist logo and brand identity for Stay Hiigh Restobar & Lounge.",
  "city pro": "We built the 'City Pro Drivers' service platform, an on-demand driver booking system with real-time tracking.",

  "services": "We offer Brand Strategy, Motion Systems, Digital Marketing, Product Engineering, AI Agents, and Automation Engines.",
  "website": "We build luxury-tech websites using React, Next.js, and WebGL. Examples include Open To Work, Deeplearning, and City Pro Drivers.",
  "ai": "Our AI solutions include 24/7 intelligent support agents and autonomous workflow automation engines.",
  "contact": "You can reach our HQ at +91 - 9941968238. We operate across IN // SG // MY. We are ready to scale your brand.",
  "hire": "Initiate the protocol by clicking the 'Contact' button in the menu. Let's build something powerful.",
  "default": "My neural pathways are processing. I can tell you about our Services, Portfolio clients like Flame or Kaleeswari, or help you initialize a Project."
};

// --- HOOKS (Moved to Top Level to Fix ReferenceError) ---

const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);
};

// --- ERROR BOUNDARY ---
const ErrorBoundary = class extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return <div className="p-8 text-white bg-black">System Malfunction. Please Reload.</div>;
    }
    return this.props.children;
  }
};

// --- 1. VISUAL CORE: THREE.JS Background (Neural Wave) ---
const ThreeBackground = () => {
  const mountRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    let timer;

    const initVanta = () => {
      if (window.VANTA && window.VANTA.FOG && mountRef.current) {
        try {
          const effect = window.VANTA.FOG({
            el: mountRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            highlightColor: 0xd8b4fe,
            midtoneColor: 0x7c3aed,
            lowlightColor: 0x1a1a1a,
            baseColor: 0x0a0a0a,
            blurFactor: 0.6,
            speed: 1.0,
            zoom: 1.0
          });
          setVantaEffect(effect);
          if (timer) clearInterval(timer);
        } catch (err) {
          console.error("Vanta initialization failed:", err);
        }
      }
    };

    // Poll for Vanta in case scripts load slowly
    if (!vantaEffect) {
      initVanta();
      timer = setInterval(initVanta, 500);
    }

    return () => {
      if (timer) clearInterval(timer);
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none bg-[#0a0a0a]"
      style={{ minHeight: '100vh', width: '100%' }}
    />
  );
};

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [isNavHover, setIsNavHover] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current && followerRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        setTimeout(() => {
          if (followerRef.current) {
            followerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
          }
        }, 50);
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('nav')) {
        setIsNavHover(true);
      } else {
        setIsNavHover(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed bg-white rounded-full pointer-events-none z-[100] mix-blend-difference -translate-x-1/2 -translate-y-1/2 hidden md:block transition-all duration-300
            ${isNavHover ? 'w-1 h-1 opacity-50' : 'w-3 h-3 opacity-100'}
        `}
      />
      <div
        ref={followerRef}
        className={`fixed border border-black/30 rounded-full pointer-events-none z-[99] transition-all duration-300 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block
            ${isNavHover ? 'w-6 h-6 opacity-20 border-black/20' : 'w-12 h-12 opacity-100'}
        `}
      />
    </>
  );
};

// --- COMPONENTS ---

const SectionHeader = ({ title, subtitle, align = "left" }) => (
  <div className={`mb-24 ${align === "center" ? "text-center" : "text-left"} relative z-10`}>
    <div className={`flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
      <div className="h-[1px] w-12 bg-indigo-500"></div>
      <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-400">Section // {title.split(' ')[0]}</span>
    </div>
    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 font-sans uppercase">
      {title}
    </h2>
    <p className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed font-light">
      {subtitle}
    </p>
  </div>
);

const DarkCard = ({ children, className = "", hover = true, onClick }) => (
  <div
    onClick={onClick}
    className={`
    relative backdrop-blur-md bg-white/40 border border-black/5 
    transition-all duration-500 overflow-hidden group
    ${hover ? 'hover:border-indigo-500/50 hover:bg-white/60 cursor-pointer' : ''}
    ${className}
  `}>
    {hover && <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>}
    <div className="relative z-10 h-full">
      {children}
    </div>
  </div>
);

const MagneticButton = ({ children, onClick, variant = "primary" }) => (
  <button
    onClick={onClick}
    className={`
      relative px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 border rounded-none
      ${variant === "primary"
        ? "bg-neutral-900 text-white border-neutral-900 hover:bg-transparent hover:text-white"
        : "bg-transparent text-white border-black/30 hover:border-black hover:bg-white/5"}
    `}
  >
    {children}
  </button>
);

const FullScreenMenu = ({ isOpen, onClose, navigateTo, activePage }) => {
  const [hoveredLink, setHoveredLink] = useState(null);

  if (!isOpen) return null;

  const links = [
    { id: 'home', label: 'Intelligence', desc: 'Global Overview' },
    { id: 'about', label: 'About Us', desc: 'The Entity' },
    { id: 'works', label: 'Projects', desc: 'Portfolio Cases' },
    { id: 'services', label: 'Expertise', desc: 'Capabilities' },
    { id: 'careers', label: 'Careers', desc: 'Join the Collective' },
    { id: 'contact', label: 'Contact', desc: 'Initialize Protocol' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-white text-white flex flex-col animate-in fade-in duration-300">
      <div className="container mx-auto px-6 py-8 flex justify-between items-center border-b border-white/10">
        <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          Navigation System
        </div>
        <div className="text-xl font-bold tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-500">
          Tagverse
        </div>
        <button
          onClick={onClose}
          className="flex items-center gap-2 group text-white hover:text-indigo-400 transition-colors uppercase font-mono text-xs tracking-widest"
        >
          Close <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
        </button>
      </div>

      <div className="flex-1 container mx-auto px-6 flex flex-col md:flex-row h-full">
        <div className="md:w-1/2 flex flex-col justify-center gap-2 md:gap-4 py-12">
          {links.map((link, idx) => (
            <button
              key={link.id}
              onClick={() => { navigateTo(link.id); onClose(); }}
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              className={`
                text-left text-4xl md:text-7xl font-black uppercase transition-all duration-500 ease-out origin-left
                ${hoveredLink && hoveredLink !== link.id ? 'opacity-20 blur-[1px] scale-95' : 'opacity-100 scale-100'}
                ${hoveredLink === link.id ? 'tracking-[0.15em] text-white translate-x-4' : 'tracking-tighter text-neutral-300'}
              `}
            >
              {link.label}
              <span className="block text-xs font-mono text-indigo-500 font-normal tracking-widest opacity-0 h-0 overflow-hidden transition-all duration-300 group-hover:h-auto group-hover:opacity-100 group-hover:mt-2">
                {link.desc}
              </span>
            </button>
          ))}
        </div>

        <div className="md:w-1/2 hidden md:flex flex-col justify-center items-center border-l border-white/10 p-12 relative overflow-hidden">
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${hoveredLink ? 'opacity-0' : 'opacity-100'}`}>
            <div className="text-center">
              <Brain className="w-24 h-24 text-white/5 mx-auto mb-6" />
              <p className="text-neutral-400 font-mono text-xs tracking-[0.3em] uppercase">Select Destination</p>
            </div>
          </div>

          {links.map((link) => (
            <div
              key={link.id}
              className={`
                absolute inset-0 bg-neutral-900 transition-opacity duration-500 flex items-center justify-center
                ${hoveredLink === link.id ? 'opacity-100' : 'opacity-0'}
              `}
            >
              <div className={`absolute inset-0 opacity-40 mix-blend-overlay ${link.id === 'home' ? 'bg-gradient-to-br from-indigo-900 to-black' :
                link.id === 'about' ? 'bg-gradient-to-br from-emerald-900 to-black' :
                  link.id === 'works' ? 'bg-gradient-to-br from-purple-900 to-black' :
                    link.id === 'careers' ? 'bg-gradient-to-br from-orange-900 to-black' :
                      'bg-gradient-to-br from-neutral-800 to-black'
                }`}></div>

              <div className="relative z-10 text-center">
                <div className="text-[10rem] font-bold text-white/5 leading-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
                  {link.id === 'works' ? '03' : link.id === 'about' ? '02' : link.id === 'careers' ? '05' : '01'}
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 uppercase">{link.desc}</h3>
                <p className="text-indigo-400 font-mono text-xs tracking-widest">Explore Section</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 border-t border-white/10 flex justify-between items-center text-xs font-mono text-neutral-400 uppercase tracking-widest">
        <span>IN // SG // MY</span>
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer">Ig</span>
          <span className="hover:text-white cursor-pointer">Li</span>
          <span className="hover:text-white cursor-pointer">Tw</span>
        </div>
      </div>
    </div>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Welcome. I am LUSKU. How can I assist you with our systems?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const generateResponse = (userInput) => {
    const text = userInput.toLowerCase();

    if ((text.includes("mean") && text.includes("lusku")) || (text.includes("stand for") && text.includes("lusku")) || text.includes("what is lusku")) {
      return KNOWLEDGE_BASE["lusku_meaning"];
    }

    if (text.includes("flame")) return KNOWLEDGE_BASE["flame"];
    if (text.includes("kaleeswari") || text.includes("tea")) return KNOWLEDGE_BASE["kaleeswari"];
    if (text.includes("elephant")) return KNOWLEDGE_BASE["elephant"];
    if (text.includes("stay hiigh") || text.includes("logo")) return KNOWLEDGE_BASE["stay hiigh"];
    if (text.includes("city pro") || text.includes("driver")) return KNOWLEDGE_BASE["city pro"];
    if (text.includes("structureo")) return KNOWLEDGE_BASE["structureo"];
    if (text.includes("service") || text.includes("do you do")) return KNOWLEDGE_BASE["services"];
    if (text.includes("web")) return KNOWLEDGE_BASE["website"];
    if (text.includes("ai") || text.includes("bot")) return KNOWLEDGE_BASE["ai"];
    if (text.includes("who") || text.includes("about")) return KNOWLEDGE_BASE["who are you"];
    if (text.includes("contact") || text.includes("call") || text.includes("hire") || text.includes("email")) return KNOWLEDGE_BASE["contact"];

    return KNOWLEDGE_BASE["default"];
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responseText = generateResponse(userMessage.text);
      setMessages(prev => [...prev, { text: responseText, isBot: true }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 bg-neutral-900 border border-white/20 rounded-2xl shadow-2xl shadow-black overflow-hidden animate-in slide-in-from-bottom-5 duration-300 flex flex-col max-h-[500px]">
          <div className="bg-white/50 p-4 border-b border-white/10 flex justify-between items-center backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-bold text-white tracking-wide uppercase">LUSKU</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-900/90 scrollbar-thin scrollbar-thumb-indigo-900">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${msg.isBot
                  ? 'bg-white/5 text-neutral-300 border border-white/5 rounded-tl-none'
                  : 'bg-indigo-600 text-white rounded-tr-none'
                  }`}>
                  <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 px-4 py-3 rounded-lg rounded-tl-none border border-white/5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce delay-150"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white/50 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query system..."
              className="flex-1 bg-transparent text-white text-sm focus:outline-none placeholder-neutral-600"
            />
            <button type="submit" className="p-2 text-indigo-500 hover:text-white transition-colors disabled:opacity-50">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-white rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center text-black hover:scale-110 transition-all duration-300 group relative z-50 overflow-hidden"
      >
        <div className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
        {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-8 h-8" />}
      </button>
    </div>
  );
};

// --- PAGE VIEWS ---

const HomeView = ({ navigateTo, onServiceSelect }) => {
  useScrollReveal();

  return (
    <div className="pb-20">
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-active {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full min-w-full min-h-full object-cover z-0"
          style={{ width: '100vw', height: '100vh' }}
        >
          <source src="/src/assets/WEB02.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/40 z-5"></div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full text-center pointer-events-none">
          <h1 className="text-[18vw] font-black text-white leading-[0.8] tracking-tighter uppercase select-none drop-shadow-2xl">
            Tagverse
          </h1>
        </div>



        <div className="absolute bottom-12 left-0 w-full px-6 flex justify-between items-end z-20">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest max-w-[200px] leading-relaxed">
            Global Authority Brand<br />Human x AI Studio
          </div>
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest text-right">
            System Online<br />V2.0.24
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="border-y border-white/10 py-6 overflow-hidden relative z-20">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-16 mx-8">
              <span className="text-neutral-400 font-bold text-xl uppercase tracking-tighter flex items-center gap-4 hover:text-white transition-colors cursor-default">
                Global Authority <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              </span>
              <span className="text-neutral-400 font-bold text-xl uppercase tracking-tighter flex items-center gap-4 hover:text-white transition-colors cursor-default">
                Neutral Architecture <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              </span>
              <span className="text-neutral-400 font-bold text-xl uppercase tracking-tighter flex items-center gap-4 hover:text-white transition-colors cursor-default">
                Automated Systems <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              </span>
              <span className="text-neutral-400 font-bold text-xl uppercase tracking-tighter flex items-center gap-4 hover:text-white transition-colors cursor-default">
                Future Proof <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* MANIFESTO (ABOUT) */}
      <section className="py-40 container mx-auto px-6 relative z-20 bg-transparent">
        <div className="max-w-4xl mx-auto reveal">
          <p className="text-3xl md:text-5xl font-light text-neutral-300 leading-tight">
            We operate at the bleeding edge of <span className="text-white font-bold">digital sentience</span>.
            Tagverse is not just an agency; it is a high-performance engine designed to build brands that dominate the algorithmic economy.
            <span className="block mt-8 text-lg text-neutral-400 max-w-2xl font-mono tracking-wide uppercase">
              Design with Authority // Code with efficiency
            </span>
          </p>
          <div className="mt-16">
            <MagneticButton onClick={() => navigateTo('about')} variant="secondary">
              Analyze The Entity
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section className="py-20 relative z-20 border-t border-white/10">
        <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter">Selected Works</h2>
          <button onClick={() => navigateTo('works')} className="hidden md:block text-neutral-400 hover:text-black uppercase text-xs font-bold tracking-widest border-b border-neutral-200 hover:border-black pb-1 transition-all">
            View All Cases
          </button>
        </div>

        <div className="space-y-32">
          {WORKS_DATA.slice(0, 3).map((work, i) => (
            <div key={i} className="group relative block w-full cursor-pointer reveal" onClick={() => navigateTo('works')}>
              <div className="container mx-auto px-6">
                <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-black/5 relative overflow-hidden mb-8 border border-black/10">
                  {work.video ? (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    >
                      <source src={work.video} type="video/mp4" />
                    </video>
                  ) : (
                    <div className="absolute inset-0 bg-transparent group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
                  )}
                  <div className={`absolute inset-0 opacity-20 mix-blend-multiply ${i % 2 === 0 ? 'bg-gradient-to-tr from-indigo-500 to-transparent' : 'bg-gradient-to-bl from-purple-500 to-transparent'}`}></div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <ArrowRight className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start border-t border-black/10 pt-6">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 uppercase tracking-tight">{work.title}</h3>
                    <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">{work.subtitle}</p>
                  </div>
                  <div className="mt-4 md:mt-0 flex gap-2">
                    {work.tags.map((tag, t) => (
                      <span key={t} className="px-3 py-1 border border-white/10 text-[10px] uppercase tracking-widest text-neutral-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES LIST (SERVICES) */}
      <section className="py-40 container mx-auto px-6 border-t border-black/10 reveal">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8">Capabilities</h2>
            <p className="text-neutral-300 max-w-sm">We provide a full-spectrum digital architecture service, from high-level strategy to deep-code execution.</p>
            <div className="mt-8">
              <MagneticButton onClick={() => navigateTo('services')}>
                Explore Systems
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-0">
            {SERVICES_DATA.map((service, i) => (
              <div
                key={i}
                className="group border-b border-white/10 py-8 flex items-center justify-between cursor-pointer hover:pl-4 transition-all duration-300"
                onClick={() => onServiceSelect(service)}
              >
                <h3 className="text-2xl md:text-4xl font-bold text-neutral-400 group-hover:text-white transition-colors uppercase tracking-tight">
                  {service.title}
                </h3>
                <ArrowRight className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-40 container mx-auto px-6 text-center reveal">
        <h2 className="text-[10vw] font-black text-white uppercase tracking-tighter leading-none mb-12">
          Let's<br />Build
        </h2>
        <MagneticButton onClick={() => navigateTo('contact')}>
          Start Project
        </MagneticButton>
      </section>
    </div>
  );
};

const WorksView = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Units' },
    { id: 'web', label: 'Web Systems' },
    { id: 'creative', label: 'Creative / Events' },
    { id: 'identity', label: 'Brand Identity' }
  ];

  const filteredWorks = filter === 'all' ? WORKS_DATA : WORKS_DATA.filter(w => w.type === filter);

  return (
    <div className="pt-40 pb-20 container mx-auto px-6">
      <SectionHeader
        title="Works Portfolio"
        subtitle="Selected case studies in digital architecture, visual systems, and brand identity."
      />

      <div className="flex flex-wrap gap-4 mb-16">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`
              px-6 py-2 rounded-full text-sm font-mono uppercase tracking-widest transition-all duration-300 border
              ${filter === cat.id
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-neutral-400 border-black/10 hover:border-white/50 hover:text-white'}
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorks.map((work, idx) => (
          <DarkCard key={idx} className="group p-0 flex flex-col h-full min-h-[450px] overflow-hidden">
            <div className="relative h-64 overflow-hidden bg-black flex-shrink-0">
              {work.video ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
                  <source src={work.video} type="video/mp4" />
                </video>
              ) : (
                <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
                  {work.type === 'web' && <Monitor className="w-12 h-12 text-indigo-500/20" />}
                  {work.type === 'creative' && <ImageIcon className="w-12 h-12 text-indigo-500/20" />}
                  {work.type === 'identity' && <PenTool className="w-12 h-12 text-indigo-500/20" />}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              <div className="absolute top-4 right-4 text-[10px] font-mono text-white/50 bg-black/50 backdrop-blur-md px-2 py-1 uppercase tracking-widest border border-white/10">
                {work.type}
              </div>
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-black/5 rounded-full text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                  {work.type === 'web' && <Monitor size={20} />}
                  {work.type === 'creative' && <ImageIcon size={20} />}
                  {work.type === 'identity' && <PenTool size={20} />}
                </div>
              </div>

              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-2">{work.title}</h3>
                <p className="text-sm text-indigo-400 uppercase tracking-widest mb-4 font-mono">{work.subtitle}</p>
                <p className="text-neutral-400 leading-relaxed text-sm">{work.desc}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
                <div className="flex gap-2">
                  {work.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase border border-black/10 px-2 py-1 rounded text-neutral-400">
                      {tag}
                    </span>
                  ))}
                </div>
                {work.type === 'web' && (
                  <ExternalLink className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                )}
              </div>
            </div>
          </DarkCard>
        ))}
      </div>
    </div>
  );
};

const CareerFormView = ({ job, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    portfolio: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application for ${job ? job.title : 'General Role'} transmitted. LUSKU is processing.`);
    onBack();
  };

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <button
        onClick={onBack}
        className="flex items-center text-neutral-400 hover:text-white transition-colors mb-12 group"
      >
        <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span className="font-mono text-xs uppercase tracking-widest">Back to Careers</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <div className="inline-block px-3 py-1 border border-indigo-500/30 text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4">
            Talent Acquisition Protocol
          </div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">
            {job ? `Target: ${job.title}` : 'Open Application'}
          </h2>
          <p className="text-neutral-400">
            {job ? `Location: ${job.location} // ID: ${job.id}` : 'Submit your profile for future indexing.'}
          </p>
        </div>

        <div className="bg-black/5 border border-black/10 p-8 md:p-12 backdrop-blur-md">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Identity Name</label>
                <input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:border-indigo-500 focus:outline-none transition-colors placeholder-white/20"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Contact Frequency</label>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:border-indigo-500 focus:outline-none transition-colors placeholder-white/20"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Digital Footprint</label>
              <input
                type="url"
                className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:border-indigo-500 focus:outline-none transition-colors placeholder-white/20"
                placeholder="Portfolio / LinkedIn / GitHub URL"
                value={formData.portfolio}
                onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Manifesto / Cover Note</label>
              <textarea
                className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl h-32 focus:border-indigo-500 focus:outline-none transition-colors resize-none placeholder-white/20"
                placeholder="Why Tagverse? What do you bring to the collective?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <div className="pt-8">
              <button className="w-full py-6 bg-white text-black font-bold uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all duration-300">
                Transmit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const CareersView = ({ navigateTo, onApply }) => {
  const jobs = [
    { title: "Senior AI Engineer", location: "Chennai / Remote", type: "Full-Time", id: "01" },
    { title: "Brand Strategist", location: "Remote", type: "Contract", id: "02" },
    { title: "React/Next.js Architect", location: "Chennai", type: "Full-Time", id: "03" },
    { title: "WebGL Motion Designer", location: "Remote", type: "Project-Based", id: "04" },
    { title: "Influencer Marketing Lead", location: "Chennai / Remote", type: "Full-Time", id: "05", desc: "Manage UGC campaigns & creator partnerships." },
    { title: "Creative Model / Talent", location: "Chennai", type: "Casting Call", id: "06", desc: "Face of future-tech campaigns." },
    { title: "Senior Video & Photo Editor", location: "Remote", type: "Full-Time", id: "07", desc: "High-end post-production & color grading." },
  ];

  return (
    <div className="pt-40 pb-20 container mx-auto px-6">
      <SectionHeader
        title="Join The Collective"
        subtitle="We are looking for architects of the future. Intelligence required. Egos optional."
      />

      <div className="grid gap-6 max-w-4xl mx-auto">
        {jobs.map((job, idx) => (
          <DarkCard key={idx} className="p-8 flex flex-col md:flex-row justify-between items-center group cursor-pointer border-black/10 hover:border-indigo-500/50" onClick={() => onApply(job)}>
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 text-xs font-mono text-indigo-500 mb-2">
                <span>ID_{job.id}</span>
                <span className="w-1 h-1 bg-white rounded-full"></span>
                <span className="uppercase">{job.location}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{job.title}</h3>
              <span className="text-sm text-neutral-400 mt-1 block">{job.type} {job.desc && <span className="text-neutral-300"> // {job.desc}</span>}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">Apply Now</span>
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </DarkCard>
        ))}
      </div>

      <div className="mt-20 text-center border-t border-black/10 pt-12">
        <p className="text-neutral-400 mb-6">Don't see your role? We are always looking for outlier talent.</p>
        <MagneticButton onClick={() => onApply(null)} variant="secondary">
          Pitch Yourself
        </MagneticButton>
      </div>
    </div>
  );
};

const ServiceDetailView = ({ service, onBack, navigateTo }) => {
  if (!service) return null;

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <button
        onClick={onBack}
        className="flex items-center text-neutral-400 hover:text-white transition-colors mb-12 group"
      >
        <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span className="font-mono text-xs uppercase tracking-widest">Back to Architecture</span>
      </button>

      <div className="max-w-5xl">
        <div className="mb-4 inline-flex items-center px-3 py-1 border border-indigo-500/30 text-indigo-400 text-xs font-mono uppercase tracking-widest">
          Service Module // 0{service.id.length}
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.85]">
          {service.title}
        </h1>
        <p className="text-2xl text-neutral-300 leading-relaxed font-light mb-16 max-w-3xl">
          {service.longDesc}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12 border-t border-black/10 pt-16">
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-8 flex items-center gap-3">
            <Zap className="text-indigo-500" /> Capabilities
          </h3>
          <ul className="space-y-4">
            {service.capabilities.map((cap, i) => (
              <li key={i} className="flex items-start text-neutral-400">
                <CheckCircle2 className="w-5 h-5 mr-3 text-neutral-300 mt-0.5 flex-shrink-0" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2">
          <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-8 flex items-center gap-3">
            <Layers className="text-indigo-500" /> Operational Protocol
          </h3>
          <div className="space-y-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="group relative pl-8 border-l border-black/10 pb-8 last:pb-0">
                <span className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-600 group-hover:bg-indigo-500 group-hover:border-indigo-500 transition-colors"></span>
                <h4 className="text-lg font-bold text-white mb-2">Phase 0{step}: {step === 1 ? 'Initialization' : step === 2 ? 'Execution' : 'Deployment'}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {step === 1
                    ? "We audit existing infrastructure and define parameters for success. This establishes the baseline for all optimization."
                    : step === 2
                      ? "Our systems engage. Neural networks adapt to your data flow while automation logic removes redundancy."
                      : "Final integration and handover. The system runs autonomously with real-time monitoring and adaptive scaling."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 p-12 bg-black/5 border border-black/10 rounded-none text-center">
        <h3 className="text-3xl font-bold text-white uppercase tracking-tight mb-6">Ready to Deploy?</h3>
        <MagneticButton onClick={() => navigateTo('contact')}>
          Initialize {service.title}
        </MagneticButton>
      </div>
    </div>
  );
};

const SystemsView = ({ onServiceSelect }) => {
  return (
    <div className="pt-40 pb-20 container mx-auto px-6">
      <SectionHeader
        title="Services // Architecture"
        subtitle="Modular digital infrastructure designed for limitless scale. We deploy intelligence as a service."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {SERVICES_DATA.map((sys, idx) => (
          <DarkCard
            key={idx}
            onClick={() => onServiceSelect(sys)}
            className="aspect-square p-8 flex flex-col justify-between group border-black/10 hover:border-white/30 cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div className="p-4 bg-black/5 rounded-full group-hover:bg-indigo-600 transition-colors duration-500">
                <sys.icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-mono text-xs text-neutral-400">0{idx + 1}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">{sys.title}</h3>
              <p className="text-neutral-400 text-sm">{sys.desc}</p>
            </div>
            <div className="flex justify-between items-center w-full mt-4">
              <div className="w-full h-[1px] bg-white/10 group-hover:bg-indigo-500 transition-colors duration-500 origin-left scale-x-0 group-hover:scale-x-100 mr-4"></div>
              <ArrowRight className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          </DarkCard>
        ))}
      </div>
    </div>
  );
};

const AboutView = ({ navigateTo }) => (
  <div className="pt-40 pb-20 container mx-auto px-6">
    <SectionHeader
      title="The Entity"
      subtitle="We are the architects of digital sentience. Tagverse exists to bridge the gap between human creativity and machine logic."
    />

    <div className="grid md:grid-cols-2 gap-20 mb-32">
      <div>
        <h3 className="text-3xl font-bold text-white mb-8 uppercase tracking-tight flex items-center gap-4">
          <span className="w-8 h-[1px] bg-indigo-500"></span>
          Manifesto
        </h3>
        <div className="space-y-6 text-lg text-neutral-400 leading-relaxed font-light">
          <p>
            The old internet is static. The future is autonomous, reactive, and personalized. We believe that in the next decade, every company will be an AI company, or they will cease to exist.
          </p>
          <p>
            Tagverse was founded on a singular premise: <span className="text-white">Design must command authority, and code must execute with ruthless efficiency.</span> We do not just build websites; we build engines of growth that work while you sleep.
          </p>
        </div>
      </div>

      <div className="border-l border-black/10 pl-8 md:pl-12 py-4">
        <h3 className="text-3xl font-bold text-white mb-8 uppercase tracking-tight flex items-center gap-4">
          <span className="w-8 h-[1px] bg-indigo-500"></span>
          Core Directives
        </h3>
        <ul className="space-y-8 font-mono text-sm">
          <li className="group cursor-default">
            <div className="flex items-center gap-4 mb-2 text-white group-hover:text-indigo-400 transition-colors">
              <span className="text-indigo-500">01</span>
              <span className="uppercase tracking-widest">Eliminate Inefficiency</span>
            </div>
            <p className="text-neutral-400 pl-8">Replace manual redundancy with automated logic loops.</p>
          </li>
          <li className="group cursor-default">
            <div className="flex items-center gap-4 mb-2 text-white group-hover:text-indigo-400 transition-colors">
              <span className="text-indigo-500">02</span>
              <span className="uppercase tracking-widest">Elevate Perception</span>
            </div>
            <p className="text-neutral-400 pl-8">Use cinematic motion to establish immediate brand dominance.</p>
          </li>
          <li className="group cursor-default">
            <div className="flex items-center gap-4 mb-2 text-white group-hover:text-indigo-400 transition-colors">
              <span className="text-indigo-500">03</span>
              <span className="uppercase tracking-widest">Scale Intelligence</span>
            </div>
            <p className="text-neutral-400 pl-8">Build systems that learn, adapt, and grow over time.</p>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-black/10 pt-24 mb-32">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16">
        <h3 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter opacity-10 leading-none">Internal Ecosystem</h3>
        <div className="text-right hidden md:block">
          <div className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Divisional Access</div>
          <div className="text-white font-bold">Authorized Personnel Only</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DarkCard
          onClick={() => navigateTo('lab')}
          className="p-12 min-h-[300px] flex flex-col justify-between group cursor-pointer border-indigo-900/30 hover:border-indigo-500"
        >
          <div className="flex justify-between items-start">
            <FlaskConical className="w-12 h-12 text-indigo-500" />
            <ArrowRight className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 transition-all" />
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2 uppercase tracking-tighter">The Lab</h4>
            <p className="text-neutral-400">Restricted Access // R&D. Explore our experimental AI models and prototypes.</p>
          </div>
        </DarkCard>

        <DarkCard
          onClick={() => navigateTo('products')}
          className="p-12 min-h-[300px] flex flex-col justify-between group cursor-pointer border-indigo-900/30 hover:border-indigo-500"
        >
          <div className="flex justify-between items-start">
            <Database className="w-12 h-12 text-indigo-500" />
            <ArrowRight className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 transition-all" />
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2 uppercase tracking-tighter">Products</h4>
            <p className="text-neutral-400">SaaS Foundations. Production-ready platforms built on Tagverse architecture.</p>
          </div>
        </DarkCard>
      </div>
    </div>

    <div className="border-t border-black/10 pt-24">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16">
        <h3 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter opacity-10 leading-none">Leadership</h3>
        <div className="text-right hidden md:block">
          <div className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Global Operations</div>
          <div className="text-white font-bold">Distributed / Decentralized</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { role: "Founder / Lead Architect", name: "Executive Control", id: "01" },
          { role: "Head of AI Research", name: "Neural Systems", id: "02" },
          { role: "Creative Director", name: "Visual Core", id: "03" }
        ].map((member, i) => (
          <div key={i} className="group border-t border-white/30 pt-6 hover:border-indigo-500 transition-colors cursor-pointer">
            <div className="flex justify-between items-center mb-4">
              <div className="text-xs font-mono text-indigo-400 uppercase tracking-widest">{member.role}</div>
              <div className="text-xs font-mono text-neutral-300">ID_0{member.id}</div>
            </div>
            <div className="text-3xl font-bold text-white uppercase group-hover:translate-x-2 transition-transform duration-300">{member.name}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const LabView = () => (
  <div className="pt-40 pb-20 container mx-auto px-6">
    <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
      <div className="lg:w-1/2">
        <div className="inline-block px-3 py-1 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-6 uppercase tracking-widest">
          Restricted Access // R&D
        </div>
        <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.8]">
          The Lab
        </h2>
        <p className="text-xl text-neutral-400 leading-relaxed font-light">
          We do not just use tools; we forge them. The Lab is our sandbox for experimental models, neural UI paradigms, and next-gen agent protocols.
        </p>
      </div>

      <div className="lg:w-1/2 w-full">
        <div className="bg-black/5 border border-black/10 p-6 font-mono text-sm shadow-2xl shadow-black/5">
          <div className="flex justify-between items-center mb-6 border-b border-black/10 pb-4">
            <span className="text-neutral-400">terminal@tagverse:~</span>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
            </div>
          </div>
          <div className="space-y-3 text-neutral-300">
            <p><span className="text-indigo-400">➜</span> initializing_neural_link...</p>
            <p className="opacity-50"> loading_modules [====================] 100%</p>
            <div className="pl-4 border-l border-white/20 my-4">
              <p className="text-emerald-400">✓ NLP Engine Active</p>
              <p className="text-emerald-400">✓ Computer Vision Ready</p>
              <p className="text-neutral-400">⚠ Generative core in standby</p>
            </div>
            <p><span className="text-indigo-400">➜</span> awaiting_input <span className="animate-pulse">_</span></p>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      {[
        { name: "Project Echo", desc: "Voice-to-action automation agent", status: "Alpha" },
        { name: "Canvas UI", desc: "Generative component builder", status: "Beta" },
        { name: "Neural Search", desc: "Semantic knowledge retrieval", status: "Concept" }
      ].map((proj, i) => (
        <div key={i} className="group border-t border-black/10 py-12 flex flex-col md:flex-row justify-between items-center hover:bg-black/5 transition-colors cursor-pointer px-4">
          <div className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
            {proj.name}
          </div>
          <div className="flex items-center gap-8 mt-4 md:mt-0">
            <span className="text-neutral-400 font-mono text-sm">{proj.desc}</span>
            <span className="px-3 py-1 border border-white/20 text-xs font-mono text-white uppercase">{proj.status}</span>
            <ArrowRight className="text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
          </div>
        </div>
      ))}
      <div className="border-t border-black/10"></div>
    </div>
  </div>
);

const ProductsView = () => (
  <div className="pt-40 pb-20 container mx-auto px-6">
    <SectionHeader title="Platforms" subtitle="Enterprise-grade SaaS foundations." />
    <div className="grid gap-8">
      {[
        {
          name: "Sentient.io",
          cat: "Marketing Automation",
          desc: "Autonomous content generation and social scheduling engine driven by real-time trend analysis.",
          version: "v2.1"
        },
        {
          name: "FluxCRM",
          cat: "Sales Intelligence",
          desc: "Predictive CRM that auto-enriches leads using behavioral data patterns.",
          version: "Enterprise"
        }
      ].map((prod, i) => (
        <DarkCard key={i} className="flex flex-col md:flex-row min-h-[400px]">
          <div className="md:w-1/2 p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black/10 bg-black/5">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Box className="text-indigo-400" />
                <span className="font-mono text-xs text-indigo-400 uppercase tracking-widest">{prod.cat}</span>
              </div>
              <h3 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">{prod.name}</h3>
            </div>
            <div className="font-mono text-xs text-neutral-400">Build: {prod.version}</div>
          </div>
          <div className="md:w-1/2 p-12 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 to-transparent"></div>

            <p className="text-xl text-neutral-300 relative z-10 mb-8 font-light">
              {prod.desc}
            </p>
            <div className="flex gap-6 relative z-10">
              <button className="text-white border-b border-white pb-1 hover:text-indigo-400 hover:border-indigo-400 transition-colors uppercase text-sm font-bold tracking-widest">
                Documentation
              </button>
              <button className="text-white border-b border-white pb-1 hover:text-indigo-400 hover:border-indigo-400 transition-colors uppercase text-sm font-bold tracking-widest">
                Live Demo
              </button>
            </div>
          </div>
        </DarkCard>
      ))}
    </div>
  </div>
);

const ContactView = () => (
  <div className="pt-40 pb-20 container mx-auto px-6">
    <div className="grid md:grid-cols-2 gap-20">
      <div>
        <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.85]">
          Start<br />Signal
        </h2>
        <p className="text-xl text-neutral-400 mb-12">
          Initiate protocol. Describe your parameters. Our intelligence network will respond.
        </p>

        <div className="space-y-6 font-mono text-sm text-neutral-400">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span>hello@tagverse.ai</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span>+91 - 9941968238</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span>IN // SG // MY</span>
          </div>
        </div>
      </div>

      <div className="bg-black/5 border border-black/10 p-8 md:p-12 backdrop-blur-md">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Identify</label>
            <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:border-indigo-500 focus:outline-none transition-colors" placeholder="Name / Organization" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Frequency</label>
            <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-indigo-500 focus:outline-none transition-colors" placeholder="Email Address" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Transmission</label>
            <textarea className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl h-32 focus:border-indigo-500 focus:outline-none transition-colors resize-none" placeholder="Project details..."></textarea>
          </div>

          <button className="w-full py-6 bg-white text-black font-bold uppercase tracking-widest hover:bg-indigo-500 transition-all duration-300">
            Send Transmission
          </button>
        </form>
      </div>
    </div>
  </div>
);

// --- 5. MAIN APP SHELL ---

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [applicationJob, setApplicationJob] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id) => {
    setActivePage(id);
    setSelectedService(null);
    setApplicationJob(null);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceNavById = (serviceId) => {
    const service = SERVICES_DATA.find(s => s.id === serviceId);
    if (service) {
      handleServiceSelect(service);
    } else {
      handleNav('services');
    }
  };

  const handleJobApply = (job) => {
    setApplicationJob(job);
    setActivePage('career-apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomeView navigateTo={handleNav} onServiceSelect={handleServiceSelect} />;
      case 'works': return <WorksView />;
      case 'services':
        return selectedService
          ? <ServiceDetailView service={selectedService} onBack={() => setSelectedService(null)} navigateTo={handleNav} />
          : <SystemsView onServiceSelect={handleServiceSelect} />;
      case 'about': return <AboutView navigateTo={handleNav} />;
      case 'lab': return <LabView />;
      case 'products': return <ProductsView />;
      case 'careers': return <CareersView navigateTo={handleNav} onApply={handleJobApply} />;
      case 'career-apply': return <CareerFormView job={applicationJob} onBack={() => setActivePage('careers')} />;
      case 'contact': return <ContactView />;
      default: return <HomeView navigateTo={handleNav} onServiceSelect={handleServiceSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden cursor-none">
      <ErrorBoundary>
        <CustomCursor />

        <FullScreenMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          navigateTo={handleNav}
          activePage={activePage}
        />

        <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-neutral-200 py-3' : 'bg-transparent py-6'}`}>
          <div className="container mx-auto px-6 relative flex justify-between items-center">

            <div className="text-[10px] font-sans font-medium text-neutral-400 uppercase tracking-[0.2em] hidden md:block">
              Human x AI Studio
            </div>

            <div
              className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNav('home')}
            >
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-950 via-purple-900 to-indigo-600 uppercase leading-none">Tagverse</span>
              </div>
            </div>

            <button
              className="flex items-center gap-3 group text-white hover:text-indigo-600 transition-colors"
              onClick={() => setIsMenuOpen(true)}
            >
              <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] hidden md:block">Menu</span>
              <div className="flex flex-col gap-1 w-5 group-hover:gap-1.5 transition-all">
                <span className="block w-full h-[1px] bg-current"></span>
                <span className="block w-full h-[1px] bg-current"></span>
                <span className="block w-full h-[1px] bg-current"></span>
              </div>
            </button>

          </div>
        </nav>

        <main className="relative z-10 transition-opacity duration-500 min-h-screen flex flex-col justify-between bg-transparent">
          {renderPage()}

          <footer className="bg-transparent text-white pt-20 pb-0 border-t border-white/10 relative overflow-hidden">
            <div className="container mx-auto px-6 mb-20 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div>
                  <h4 className="font-bold mb-6 text-lg">Menu</h4>
                  <ul className="space-y-4 text-indigo-200/60 text-sm">
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNav('services')}>Services</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNav('works')}>Works</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNav('about')}>About Us</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNav('careers')}>Careers</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNav('contact')}>Contact</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-6 text-lg">Services</h4>
                  <ul className="space-y-4 text-indigo-200/60 text-sm">
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('brand-strategy')}>Brand Strategy</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('motion-systems')}>Motion Video & Animation</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('digital-marketing')}>Social Media Marketing</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('brand-strategy')}>Digital-First Branding</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('product-engineering')}>UX/UI Design</li>
                    <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleServiceNavById('product-engineering')}>Website Development</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-6 text-lg">Legal</h4>
                  <ul className="space-y-4 text-indigo-200/60 text-sm">
                    <li className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Accessibility Statement</li>
                  </ul>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="flex flex-col gap-2 text-lg font-bold">
                    <a href="#" className="hover:text-indigo-400 transition-colors underline decoration-1 underline-offset-4">Instagram</a>
                    <a href="#" className="hover:text-indigo-400 transition-colors underline decoration-1 underline-offset-4">Awwwards</a>
                    <a href="#" className="hover:text-indigo-400 transition-colors underline decoration-1 underline-offset-4">LinkedIn</a>
                  </div>

                  <div className="mt-12 md:mt-0 text-indigo-200/60 text-sm">
                    ©2026 Tagverse. All rights reserved.
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full overflow-hidden leading-none relative z-10">
              <h1 className="text-[18vw] font-black text-white/40 tracking-tighter text-center uppercase whitespace-nowrap -mb-10 select-none pointer-events-none">
                TAGVERSE
              </h1>
            </div>
          </footer>
        </main>

        <Chatbot />
      </ErrorBoundary>
    </div>
  );
};

export default App;
