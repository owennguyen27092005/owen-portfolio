import { useState, useEffect, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  const phrases = [
    "Strategic Finance",
    "Investment Analysis",
    "M&A Enthusiast",
    "AI-Applied"
  ];

  // Typing effect
  useEffect(() => {
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentPhrase = phrases[currentPhraseIndex];
      
      if (isDeleting) {
        setTypedText(currentPhrase.substring(0, currentCharIndex - 1));
        currentCharIndex--;
        typingSpeed = 50;
      } else {
        setTypedText(currentPhrase.substring(0, currentCharIndex + 1));
        currentCharIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && currentCharIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 1500; // Pause at end of phrase
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Pause before typing next phrase
      }

      setTimeout(type, typingSpeed);
    };

    const timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id') || '';
        }
      });
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) current = lastSection.getAttribute('id') || current;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-[#f97316] selection:text-white">
      {/* Background Animation */}
      <div className="fixed inset-0 z-[-1] overflow-hidden bg-black">
        {/* Animated Grid */}
        <div className="absolute inset-[-100%] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] animate-grid"></div>
        
        {/* Subtle glowing orbs for depth */}
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[#f97316] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#ea580c] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
        
        {/* Vignette effect to fade out edges */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_100%)]"></div>
      </div>

      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 pt-6 px-6 md:px-10 flex justify-between items-start pointer-events-none">
        {/* Logo */}
        <div className="pointer-events-auto">
          <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="group flex items-center">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#f97316]/50 group-hover:bg-[#f97316]/10 transition-all duration-300 backdrop-blur-md shadow-lg">
              <span className="font-heading font-bold text-white group-hover:text-[#f97316] text-lg tracking-tighter transition-colors">ON</span>
            </div>
          </a>
        </div>

        {/* Floating Pill Nav (Desktop) */}
        <nav className="hidden md:flex pointer-events-auto absolute left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-6 py-2.5 items-center gap-8 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`font-sans text-sm font-medium transition-all duration-300 relative ${
                activeSection === link.href.substring(1) ? 'text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#f97316] rounded-full shadow-[0_0_8px_#f97316]"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Right Action */}
        <div className="pointer-events-auto hidden md:block">
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full transition-all backdrop-blur-md flex items-center gap-2"
          >
            Let's Talk <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-[5.5vw] font-bold font-heading leading-tight mb-6"
            >
              I'm <span className="text-highlight">Owen Nguyen</span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-3xl text-white/80 font-medium mb-12 h-10 flex items-center justify-center gap-1"
            >
              <span>{typedText}</span>
              <span className="w-[3px] h-[1.2em] bg-white/80 animate-pulse"></span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white font-heading font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                Contact Me
              </a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-5xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            About Me
          </motion.h2>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-2/5 flex justify-center"
            >
              <div className="relative w-64 h-80 md:w-full md:h-[460px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                <img 
                  src="/headshot.jpg" 
                  alt="Owen Nguyen" 
                  className="object-cover object-top origin-top w-full h-full transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="pointer-events-none absolute inset-0 left-0 top-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-2/3 space-y-6 text-white/80 text-lg leading-relaxed"
            >
              <p>
                Hi! I’m <span className="text-highlight font-medium">Owen Nguyen</span>, an Economics and Business Analytics student at DePauw University with a strong interest in finance, business strategy, and global markets. I enjoy learning how companies grow and make better financial and investment decisions.
              </p>
              <p>
                My experience spans the consulting, banking, and investment management industries. From there, I have worked on financial analysis, credit assessment, valuation, forecasting, portfolio reporting, and market research. I'm also learning how to apply AI to improve research, organize information, automate repetitive tasks, and work more efficiently while still applying my own judgment.
              </p>
              <p>
                My journey is still unfolding, and I am excited to continue learning from others and take on new challenges. Let’s connect and share ideas about markets, business strategy, and the changing role of technology in finance.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="max-w-5xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            Education
          </motion.h2>

          <div className="space-y-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl p-px bg-gradient-to-b from-orange-500/45 via-white/[0.12] to-white/[0.05] shadow-[0_0_48px_-20px_rgba(249,115,22,0.2)] overflow-hidden"
            >
              <div className="rounded-2xl bg-zinc-950/90 backdrop-blur-sm p-6 md:p-8 ring-1 ring-inset ring-white/[0.06]">
                <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
                  <div className="flex justify-center md:block shrink-0 md:w-[min(100%,11rem)]">
                    <img
                      src="/DPU.png"
                      alt="DePauw University"
                      className="w-36 h-36 md:w-44 md:h-44 object-contain mx-auto md:mx-0"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div className="min-w-0">
                        <h3 className="text-highlight text-2xl md:text-3xl font-heading font-bold tracking-tight">
                          DePauw University
                        </h3>
                        <p className="text-[#a1a1a1] text-sm md:text-base italic mt-1">
                          Greencastle, Indiana
                        </p>
                      </div>
                      <span className="text-[#a1a1a1] text-sm md:text-base shrink-0 md:pt-1">
                        Expected December 2027
                      </span>
                    </div>
                    <p className="text-white font-bold text-lg md:text-xl mt-5">
                      B.A. in Economics and Business Analytics
                    </p>
                    <ul className="mt-6 pl-4 border-l border-white/20 space-y-4">
                      <li className="text-white text-base leading-relaxed pl-5 relative timeline-bullet">
                        <strong>Relevant Coursework:</strong>{' '}
                        Financial Accounting, Managerial Accounting, Corporate Finance, Investment Analysis & Portfolio Management, Econometrics, Money Banking, Business Analytics III, Organizational Behavior Analytics and AI, Tps: Data Visualization in Tableau.
                      </li>
                      <li className="text-white text-base leading-relaxed pl-5 relative timeline-bullet">
                        <strong>Honors & Achievements:</strong>{' '}
                        Dean's List, DePauw Distinguished Scholarship, DePauw Consulting Case Competition 2025 (3rd Place), Top 3 Finalist NCAA Analytics Challenge 2026, Stout’s FLF Valuation Advisory Case Competition (1st Place).
                      </li>
                      <li className="text-white text-base leading-relaxed pl-5 relative timeline-bullet">
                        <strong>Certifications:</strong>{' '}
                        Chartered Financial Analyst (CFA) Level I Candidate, Securities Industry Essentials (SIE) Exam Passed, Wall Street Prep Financial & Valuation Modeling, Bloomberg Market Concepts, Bloomberg Finance Fundamentals.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            Experience
          </motion.h2>

          <div className="space-y-16">
            {/* Frontier Airlines */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/frontier.jpeg"
                    alt=""
                    className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0"
                    aria-hidden
                  />
                  <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                    <div>
                      <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">Frontier Airlines</h3>
                      <div className="text-xl text-white font-medium">Incoming Financial Analyst Intern, Enterprise Finance FP&A</div>
                    </div>
                    <div className="mt-1 md:mt-0 md:text-right">
                      <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.6rem]">Denver, CO</div>
                      <div className="text-white/60 text-base font-normal">Jan 2027 - May 2027</div>
                    </div>
                  </div>
                </div>

              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Selected for Spring 2027 FP&A co-op with anticipated responsibilities in financial forecasting, budget variance analysis, cost optimization, and operational performance reporting
                </li>
              </ul>
            </motion.div>

            {/* Bridge Builder Strategies */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
             <div className="flex items-center gap-4 mb-4">
                <img
                  src="/bbs-logo.png"
                  alt=""
                  className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                  aria-hidden
                />
                <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                  <div>
                    <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">Bridge Builder Strategies</h3>
                    <div className="text-xl text-white font-medium">Finance & Strategy Intern</div>
                  </div>
                  <div className="mt-1 md:mt-0 md:text-right">
                    <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.6rem]">Indianapolis, IN</div>
                    <div className="text-white/60 text-base font-normal">Jun 2026 - Dec 2026</div>
                  </div>
                </div>
              </div>
              
              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Supported revenue forecasting and pricing decisions across 10 service lines by analyzing 3 years of historical data, benchmarking competitor pricing, and modeling base, upside, and downside scenarios
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Delivered financial analysis and executive recommendations for 2+ nonprofit clients with combined operating budgets exceeding $5M by interpreting 3 years of financial statements and evaluating 8+ financial and operating ratios
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Reduced quote preparation time by 60% by implementing an internal pricing tool with LLM API integration, automating manual pricing tasks to support sales and financial decision-making
                </li> 
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Cut research time by 30% by using Claude and ChatGPT to organize findings from 20+ industry reports and regulatory filings, verifying AI-generated outputs against primary sources for accuracy
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Aligned financial analysis with stakeholder needs across 3+ nonprofit projects by interviewing client leadership, identifying business priorities, and coordinating project scope and deliverables with internal teams
                </li>
              </ul>
            </motion.div>

            {/* Vietnam-Russia Bank */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/vrb.png"
                    alt=""
                    className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0"
                    aria-hidden
                  />
                  <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                    <div>
                      <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">Vietnam-Russia Bank</h3>
                      <div className="text-xl text-white font-medium">Financial Analyst Intern</div>
                    </div>
                    <div className="mt-1 md:mt-0 md:text-right">
                      <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.6rem]">Hanoi, Vietnam</div>
                      <div className="text-white/60 text-base font-normal">June 2025 - Aug 2025</div>
                    </div>
                  </div>
                </div>
              
              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Evaluated $2.5M in syndicated loan exposure across 2 manufacturing borrowers by assessing financial performance, liquidity, leverage, and debt repayment capacity to support credit underwriting
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Identified $300K in potential debt repayment shortfalls under downside operating scenarios by developing 5-year cash flow projections and stress-testing debt service and interest coverage ratios through Excel modeling
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Shortened credit assessment turnaround time by 25% through standardization of financial statement analysis, borrower risk assessments, and credit recommendation reports by using AI tools (ChatGPT, Claude) for senior management
                </li>
              </ul>
            </motion.div>

            {/* VPS Securities */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/vps.png"
                    alt=""
                    className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain bg-white p-1 shrink-0 border border-white/10"
                    aria-hidden
                  />
                  <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                    <div>
                      <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">VPS Securities</h3>
                      <div className="text-xl text-white font-medium">Investment Management Analyst Intern</div>
                    </div>
                    <div className="mt-1 md:mt-0 md:text-right">
                      <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.6rem]">Hanoi, Vietnam</div>
                      <div className="text-white/60 text-base font-normal">June 2024 - Aug 2024</div>
                    </div>
                  </div>
                </div>
              
              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Supported portfolio monitoring across 6 client accounts representing approximately $450K in assets through investment performance analysis, sector exposure assessment, and portfolio risk evaluation
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Conducted weekly fundamental equity research across 5 publicly listed banks, analyzing earnings performance, financial statements, profitability, valuation multiples, and market trends
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Reduced investment reporting turnaround time by 30% through development of 3 standardized Excel reporting templates, improving financial data consolidation and portfolio monitoring efficiency
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-12"
          >
            Projects & Competitions
          </motion.h2>

          <div className="flex md:justify-start gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-8 px-4 -mx-4">
              {/* AI-Polished Resumes and Bias in Screening Decisions */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-none w-[340px] md:w-[400px] snap-start bg-white/5 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/DPU.png"
                      alt=""
                      className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                      aria-hidden
                    />
                    <h3 className="text-highlight text-xl font-heading font-semibold">AI-Polished Resumes and Bias in Screening Decisions</h3>
                  </div>
                  <a href="https://hiring-bias-survey.vercel.app" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#f97316] transition-colors mt-1 shrink-0" aria-label="View Hiring Bias Study">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-white/60 text-sm mb-4 italic">Economics Research Assistant | Faculty-Supervised Research</p>
                
                <div className="space-y-4 text-white/80 text-[0.95rem] leading-relaxed mb-6">
                  <p><strong>Context:</strong> Investigated how AI-polished application materials and candidate-origin signals influence hiring decisions through a faculty-supervised behavioral economics study.</p>
                  <p><strong>Analysis:</strong> Designed a controlled 2×2 experiment comparing human-written versus AI-polished materials and domestic versus international candidate signals while controlling for qualifications, experience, and application structure.</p>
                  <p><strong>Outcome:</strong> Developed and deployed a web-based survey and structured response data to support statistical analysis of potential bias in hiring decisions.</p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Behavioral Economics</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Experimental Design</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Statistical Modeling</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Data Analysis</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Survey Methodology</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Generative AI</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Web Development</span>
                </div>
              </div>
            </motion.div>


             {/* NCAA Men's Final Four Analytics Challenge 2026 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-none w-[340px] md:w-[400px] snap-start bg-white/5 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/ncaa.png"
                      alt=""
                      className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                      aria-hidden
                    />
                    <h3 className="text-highlight text-xl font-heading font-semibold">NCAA Men's Final Four Analytics Challenge 2026</h3>
                  </div>
                  <a href="https://drive.google.com/file/d/1zC_kRTKLp5sApitxIUSA2WrcNOvZl0aV/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#f97316] transition-colors mt-1 shrink-0" aria-label="View NCAA Analytics Project">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-white/60 text-sm mb-4 italic">Predictive Modeling for Tournament Selection & Seeding</p>
                
                <div className="space-y-4 text-white/80 text-[0.95rem] leading-relaxed mb-6">
                  <p><strong>Context:</strong> Finished as a Top 3 finalist among 198 teams nationwide in a competition designed to replicate the NCAA tournament committee’s selection and seeding decisions.</p>
                  <p><strong>Analysis:</strong> Co-developed a two-stage predictive modeling system using XGBoost and CatBoost, integrating approximately 1,350 historical team-season observations from NCAA, KenPom, and ESPN.</p>
                  <p><strong>Outcome:</strong> Achieved a test ROC-AUC of 98.01% and an F1 score of 83.6% for tournament qualification prediction. Applied SHAP analysis to identify the most influential performance factors behind model predictions.</p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Python</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Machine Learning</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Predictive Modeling</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Statistical Modeling</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Feature Engineering</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Data Integration</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Model Evaluation</span>
                </div>
              </div>
            </motion.div>

            
            {/* Harvard M&A Global Case Competition 2026 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-none w-[340px] md:w-[400px] snap-start bg-white/5 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/harvard.png"
                      alt=""
                      className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                      aria-hidden
                    />
                    <h3 className="text-highlight text-xl font-heading font-semibold">Harvard M&A Global Case Competition 2026</h3>
                  </div>
                  <a href="https://drive.google.com/file/d/1PbO0nRUT8csDDOv5L4w-RdhxvUTqfimM/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#f97316] transition-colors mt-1 shrink-0" aria-label="View Harvard M&A Global Case Project">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-white/60 text-sm mb-4 italic">Aerospace & Defense | M&A Advisory</p>
                
                <div className="space-y-4 text-white/80 text-[0.95rem] leading-relaxed mb-6">
                  <p><strong>Context:</strong> Evaluated the strategic rationale and financial feasibility of a hypothetical merger between Thales and Rheinmetall within the European aerospace and defense industry.</p>
                  <p><strong>Analysis:</strong> Assessed operational synergies, vertical integration, cross-selling opportunities, and recurring revenue potential. Conducted company valuation, comparable company analysis, peer benchmarking, and WACC sensitivity analysis to evaluate transaction feasibility.</p>
                  <p><strong>Outcome:</strong> Identified approximately $126.6 million in projected R&D cost savings and potential strategic benefits while assessing acquisition pricing, financing constraints, and post-merger integration risks.</p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Mergers & Acquisitions</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Business Valuation</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Financial Modeling</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Due Diligence</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Synergy Analysis</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Corporate Strategy</span>
                </div>
              </div>
            </motion.div>

            
            {/* CFA Research Challenge 2025-2026 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex-none w-[340px] md:w-[400px] snap-start bg-white/5 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/cfa-logo.png"
                      alt=""
                      className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                      aria-hidden
                    />
                    <h3 className="text-highlight text-xl font-heading font-semibold">CFA Research Challenge 2025-2026</h3>
                  </div>
                  <a href="https://drive.google.com/file/d/1GlxQrGDDAZhcFEOLiq0zIOmTGWDGv0Gs/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#f97316] transition-colors mt-1 shrink-0" aria-label="View CFA Research Challenge Project">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-white/60 text-sm mb-4 italic">Equity Research & Valuation | Allegion (NYSE: ALLE)</p>
                
                <div className="space-y-4 text-white/80 text-[0.95rem] leading-relaxed mb-6">
                  <p><strong>Context:</strong> Led a five-member DePauw University team in the CFA Institute Research Challenge, evaluating Allegion’s financial performance, competitive positioning, and long-term growth prospects.</p>
                  <p><strong>Analysis:</strong> Developed an equity valuation using discounted cash flow (DCF), comparable company analysis, financial forecasting, industry research, and ESG assessment. Projected approximately 6% annualized revenue growth based on long-term operating assumptions.</p>
                  <p><strong>Outcome:</strong> Delivered a BUY recommendation with a $199 target price, representing 20.6% projected upside at the time of analysis, supported by a comprehensive equity research report.</p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Equity Research</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">DCF Valuation</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Financial Statement Analysis</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Financial Modeling</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">Industry Research</span>
                  <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">ESG Analysis</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Leadership Section */}
        <section id="leadership" className="max-w-5xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            Leadership
            </motion.h2>

          <div className="space-y-16">
            {/* CFA Society Indianapolis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/cfa-logo.png"
                    alt=""
                    className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                    aria-hidden
                  />
                  <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                   <div>
                     <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">CFA Society Indianapolis</h3>
                     <div className="text-xl text-white font-medium">USA Student Ambassador</div>
                   </div>
                   <div className="mt-1 md:mt-0 md:text-right">
                     <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.2rem]">Indianapolis, IN</div>
                     <div className="text-white/60 text-base font-normal">Aug 2026 – Present</div>
                   </div>
                  </div>
                </div>
              
              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Serve as a bridge between CFA Society Indianapolis and my university community, connecting peers with finance professionals and CFA resources
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Promote CFA Society events and exam, certification, and career-development opportunities to students across Indianapolis
                </li>
              </ul>
            </motion.div>
            
            {/* DePauw Consulting Group */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/DCG logo.png"
                    alt=""
                    className="h-14 w-14 md:h-16 md:w-16 rounded-lg object-contain shrink-0 border border-white/10 bg-white p-1"
                    aria-hidden
                  />
                  <div className="flex-grow min-w-0 flex flex-col md:flex-row md:items-start justify-between">
                    <div>
                      <h3 className="text-highlight text-2xl md:text-[2rem] font-heading font-semibold">DePauw Consulting Group</h3>
                      <div className="text-xl text-white font-medium">Co-President</div>
                    </div>
                    <div className="mt-1 md:mt-0 md:text-right">
                      <div className="text-white/60 text-base font-normal leading-[1.6] md:leading-[2.2rem]">Greencastle, IN</div>
                      <div className="text-white/60 text-base font-normal">May 2026 - Present</div>
                    </div>
                  </div>
                </div>
              
              <ul className="mt-6 pl-5 border-l-2 border-white/10 ml-2 space-y-4">
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Manage the organization’s $5,000 annual budget, using Excel to forecast event costs and allocate funding across workshops, company tours, case competitions, marketing, and member-development initiatives
                </li>
                <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                  Lead a 4-member executive team in planning 10+ networking events, speaker sessions, consulting workshops, pro bono projects, and mentorship program, connecting 80+ students with alumni, recruiters, and consulting and finance professionals
                </li>
              </ul>
            </motion.div>
            </div>
         </section>


        {/* Skills Section */}
        <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            Skills & Expertise
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <ul className="space-y-6 pl-5 border-l-2 border-white/10 ml-2">
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Advanced Excel:</strong> Pivot Tables, XLOOKUP / INDEX-MATCH, SUMIFS, data cleaning, reconciliation templates, sensitivity & scenario tables
              </li>
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Financial Analysis:</strong> GAAP, Financial statement analysis (IS/BS/CF), budgeting and forecasting, working capital, income tax, depreciation, debt schedules, coverage metrics (DSCR / interest coverage), profitability analysis, risk assessment, KPI reporting, scenario modeling
              </li>
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Valuation:</strong> DCF, comparable company analysis, precedent transactions, WACC and cost of capital, terminal value analysis, football field valuation
              </li>
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Programming & Visualization:</strong> Python (Pandas for data cleaning and analysis), SQL (basic queries), Tableau (dashboard creation), Claude Code, ChatGPT, and LLM-assisted research and workflow automation
              </li>
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Market Data Tools:</strong> Bloomberg Terminal, Capital IQ, SEC EDGAR, FRED, Yahoo Finance
              </li>
              <li className="text-white/80 text-lg pl-6 relative timeline-bullet">
                <strong className="text-white font-semibold">Interests:</strong> Playing basketball, golf, traveling (have been to 20+ countries), cooking and learning new languages
              </li>
            </ul>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-4xl mx-auto px-6 py-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg mb-12 max-w-2xl mx-auto"
          >
            Currently seeking opportunities in corporate finance, FP&A, valuation, M&A, and strategy. Available for full-time, part-time roles and internships.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6"
          >
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=anhl.nguyenwork%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-[#f97316] text-[#f97316] font-heading font-semibold rounded-full hover:bg-[#f97316] hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(249,115,22,0.1)] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
            >
              <Mail className="mr-2 w-5 h-5" /> Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/owen-nguyen-depauw/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-heading font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <Linkedin className="mr-2 w-5 h-5" /> LinkedIn
            </a>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40 mt-12">
       <p>
          &copy; {new Date().getFullYear()} Owen Nguyen. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
