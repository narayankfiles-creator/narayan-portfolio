import { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Database, 
  Server, 
  Terminal, 
  Wrench,
  ChevronRight,
  Smartphone,
  Sun,
  Moon,
  Award,
  BarChart
} from 'lucide-react';

// Custom SVG Components to replace the removed Lucide brand icons
const GithubIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'certifications', 'skills'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= 0 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const certifications = [
    { title: "AI Fluency: Framework and Foundations", issuer: "Anthropic", date: "Apr 2026" },
    { title: "Claude Code in Action", issuer: "Anthropic", date: "Mar 2026" },
    { title: "Agentic AI: Building the Next Generation of Smart Agents", issuer: "Udemy", date: "Mar 2026" },
    { title: "Master WordPress by Building 7 Sites + AI Techniques", issuer: "Udemy", date: "Mar 2026" },
    { title: "Career Essentials in GitHub Copilot", issuer: "GitHub", date: "Nov 2025" },
    { title: "Getting Started as a Full-Stack Web Developer", issuer: "LinkedIn", date: "Nov 2025" }
  ];

  return (
    <div className={`${theme} transition-colors duration-300`}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-sans overflow-x-hidden selection:bg-cyan-500/30 transition-colors duration-300">
        
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 dark:bg-cyan-600/10 blur-[120px] pointer-events-none transition-colors duration-300"></div>
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 dark:bg-blue-600/10 blur-[120px] pointer-events-none transition-colors duration-300"></div>

        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 py-4 shadow-sm dark:shadow-none' : 'bg-transparent py-6'}`}>
          <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
            <div className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white cursor-pointer" onClick={() => scrollTo('home')}>
              NK<span className="text-cyan-500 dark:text-cyan-400">.</span>
            </div>
            
            <div className="hidden lg:flex space-x-8 text-sm font-medium">
              {['Home', 'About', 'Experience', 'Projects', 'Certifications', 'Skills'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase())}
                  className={`transition-colors hover:text-cyan-500 dark:hover:text-cyan-400 ${activeSection === item.toLowerCase() ? 'text-cyan-600 dark:text-cyan-400 font-semibold' : 'text-slate-500 dark:text-slate-400'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:bg-slate-300 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-all"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button onClick={() => scrollTo('contact')} className="hidden md:block px-5 py-2 rounded-full bg-slate-900 dark:bg-white/5 border border-transparent dark:border-white/10 text-white hover:bg-slate-800 dark:hover:bg-white/10 transition-all text-sm font-medium">
                Let's Talk
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
          
          <section id="home" className="min-h-[80vh] flex flex-col justify-center items-start pt-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-sm font-medium mb-6 transition-colors">
              <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 mr-2 animate-pulse"></span>
              Available for new opportunities
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4 leading-tight transition-colors">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-500">Narayan.</span><br />
              Software Engineer (Web & AI)
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed transition-colors">
              Innovative developer with a strong foundation in the MERN stack and Flutter. Adept at engineering scalable cross-platform applications, RESTful APIs, and robust AI-integrated backend architectures.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo('projects')} className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center shadow-lg shadow-cyan-500/20">
                View My Work <ChevronRight className="ml-2 w-4 h-4" />
              </button>
              <div className="flex space-x-4 ml-2">
                <a href="https://github.com/narayankfiles-creator" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-all flex items-center justify-center shadow-sm dark:shadow-none">
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/narayan-kshirsagar-19a845283" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-all flex items-center justify-center shadow-sm dark:shadow-none">
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </section>

          <section id="about" className="py-20 border-t border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex items-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mr-4 transition-colors">About Me</h2>
              <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow transition-colors"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 transition-colors">
                  Based in <strong className="text-slate-900 dark:text-slate-200">Chhatrapati Sambhajinagar, India</strong>, I am a passionate developer currently pursuing my B.Tech in Information Technology at MGM University. 
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 transition-colors">
                  Beyond writing code, I thrive on problem-solving—troubleshooting complex full-stack architectures and translating ambiguous business requirements into robust database schemas. I also actively serve as the Unit Head for the IICT NSS Unit and as a Core Event Management Member for GDSC.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none transition-colors">
                    <h4 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-1">1+</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Year coding experience</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none transition-colors">
                    <h4 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-1">10+</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Projects completed</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center mb-6 transition-colors">
                  <GraduationCap className="mr-3 w-5 h-5 text-cyan-600 dark:text-cyan-400" /> Education Journey
                </h3>
                
                <div className="relative pl-6 border-l border-slate-200 dark:border-white/10 space-y-8 transition-colors">
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-cyan-500 dark:bg-cyan-400 transition-colors"></div>
                    <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl hover:border-cyan-500/30 shadow-sm dark:shadow-none transition-all">
                      <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 tracking-wider uppercase mb-1 block">2022 - 2026</span>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">B.Tech, Information Technology</h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">MGM University, Chhatrapati Sambhajinagar</p>
                      <p className="text-slate-500 dark:text-slate-500 text-sm font-medium">CGPA: 7.48 (Till 7th Sem)</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-slate-400 dark:bg-slate-700 transition-colors"></div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-1 block">2022</span>
                      <h4 className="text-md font-semibold text-slate-800 dark:text-slate-200">HSC (Class XII)</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">SB College of Science • 72.00%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="py-20 border-t border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex items-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mr-4 transition-colors">Experience</h2>
              <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow transition-colors"></div>
            </div>

            <div className="space-y-6">
              <div className="group relative bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-cyan-200 dark:hover:bg-white/10 shadow-sm hover:shadow-md dark:shadow-none transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">Part-Time Backend Developer</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-md mt-1 flex items-center">
                      <Briefcase className="w-4 h-4 mr-2" /> STAPL <span className="mx-2">•</span> Pune, India
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-sm font-medium border border-cyan-200 dark:border-cyan-500/20 inline-block transition-colors">
                    Mar 2026 - Present
                  </div>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Transitioned to part-time role, taking on system architecture and deployment responsibilities.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Developed scalable backend APIs using FastAPI and Node.js for continuous feature integration.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Managed PostgreSQL operations, ensuring data integrity and optimizing query responses.</span></li>
                </ul>
              </div>

              <div className="group relative bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-blue-200 dark:hover:bg-white/10 shadow-sm hover:shadow-md dark:shadow-none transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Backend Developer Intern</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-md mt-1 flex items-center">
                      <Briefcase className="w-4 h-4 mr-2" /> STAPL <span className="mx-2">•</span> Pune, India
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-white/10 inline-block transition-colors">
                    Dec 2025 - Mar 2026
                  </div>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Engineered backend solutions using Node.js and FastAPI for core product infrastructure.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Designed AI-driven features using LangChain and RAG pipelines to enhance data processing.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Delivered assigned modules ahead of deadlines through agile workflows and daily stand-ups.</span></li>
                </ul>
              </div>

              <div className="group relative bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-slate-300 dark:hover:bg-white/10 shadow-sm hover:shadow-md dark:shadow-none transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-slate-600 dark:group-hover:text-blue-400 transition-colors">SQL Developer Intern</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-md mt-1 flex items-center">
                      <Database className="w-4 h-4 mr-2" /> PLASMID <span className="mx-2">•</span> Remote
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-white/10 inline-block transition-colors">
                    Jun 2025 - Jul 2025
                  </div>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-slate-400 dark:text-slate-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Designed a highly normalized MySQL database schema for an Online Retail Application.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-slate-400 dark:text-slate-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Developed structures for secure authentication, dynamic cataloging, and transaction processing.</span></li>
                  <li className="flex items-start"><ChevronRight className="w-5 h-5 text-slate-400 dark:text-slate-500 mr-2 flex-shrink-0 mt-0.5" /> <span>Wrote optimized SQL queries, significantly improving data retrieval times.</span></li>
                </ul>
              </div>
            </div>
          </section>

          <section id="projects" className="py-20 border-t border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex items-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mr-4 transition-colors">Featured Projects</h2>
              <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow transition-colors"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              
              <div className="group flex flex-col justify-between bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-cyan-400 dark:hover:border-cyan-500/30 hover:shadow-xl dark:hover:bg-white/[0.07] transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity">
                  <Terminal className="w-24 h-24 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Local AI Autonomous System</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    Built a localized, autonomous AI agent executing multi-step tasks with 100% data privacy. Designed a lightweight FastAPI backend for task orchestration and real-time updates.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-8">
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 mr-2"></div> Implemented custom RAG pipeline</li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 mr-2"></div> Queried/summarized local document repositories</li>
                  </ul>
                </div>
                <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                  {['Python', 'FastAPI', 'LangChain', 'Local LLMs', 'Vector DBs'].map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cyan-700 dark:text-cyan-200 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group flex flex-col justify-between bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-blue-400 dark:hover:border-blue-500/30 hover:shadow-xl dark:hover:bg-white/[0.07] transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity">
                  <Server className="w-24 h-24 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Athlete Performance Platform</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    Engineered a RESTful API architecture for a sports academy platform. Developed analytics modules for real-time performance feedback and wearable metric tracking.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-8">
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mr-2"></div> FastAPI & PostgreSQL integration</li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mr-2"></div> JWT Authentication & RBAC implementation</li>
                  </ul>
                </div>
                <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                  {['FastAPI', 'PostgreSQL', 'Python', 'React.js', 'JWT'].map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-blue-700 dark:text-blue-200 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group flex flex-col justify-between bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl hover:border-purple-400 dark:hover:border-purple-500/30 hover:shadow-xl dark:hover:bg-white/[0.07] transition-all relative overflow-hidden md:col-span-2 lg:col-span-1">
                <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity">
                  <Smartphone className="w-24 h-24 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Virtual Try-On Clothes App</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    Developed ML/DL pipelines in Python for image segmentation and seamless garment blending. Designed an intuitive, cross-platform Flutter frontend for real-time virtual try-ons.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-8">
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400 mr-2"></div> Responsive FastAPI & ComfyUI backend</li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400 mr-2"></div> Processed complex computer vision requests</li>
                  </ul>
                </div>
                <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                  {['Flutter', 'Python', 'FastAPI', 'ComfyUI'].map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-purple-700 dark:text-purple-200 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </section>

          <section id="certifications" className="py-20 border-t border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex items-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mr-4 transition-colors">Licenses & Certifications</h2>
              <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow transition-colors"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl hover:shadow-lg dark:hover:bg-white/10 transition-all flex flex-col h-full shadow-sm dark:shadow-none">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-500/10 flex items-center justify-center border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex-shrink-0 transition-colors">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2 leading-snug">{cert.title}</h3>
                  <div className="mt-auto pt-4">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{cert.issuer}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Issued {cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="py-20 border-t border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex items-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mr-4 transition-colors">Technical Arsenal</h2>
              <div className="h-px bg-slate-200 dark:bg-white/10 flex-grow transition-colors"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors">
                <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 flex items-center justify-center mb-6 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 transition-colors">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 transition-colors">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Flutter', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript (ES6+)'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 transition-colors">
                  <Server className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 transition-colors">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express.js', 'FastAPI', 'Java'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-200 dark:border-purple-500/20 text-purple-600 dark:text-purple-400 transition-colors">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 transition-colors">Databases</h3>
                <div className="flex flex-wrap gap-2">
                  {['PostgreSQL', 'MongoDB', 'MySQL', 'Vector DBs'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 transition-colors">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 transition-colors">Tools & Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Git', 'GitHub', 'ComfyUI', 'Postman', 'LangChain'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors">
                <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-200 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 transition-colors">
                  <BarChart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 transition-colors">Data & Analytics</h3>
                <div className="flex flex-wrap gap-2">
                  {['Power BI', 'Data Analytics', 'Pandas', 'NumPy', 'Data Visualization'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </section>

        </main>

        <footer id="contact" className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-white/10 pt-20 pb-10 relative z-10 transition-colors">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 transition-colors">Let's build something great.</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto transition-colors">
              Currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
              <a href="mailto:narayankfiles@gmail.com" className="flex items-center px-6 py-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 hover:border-cyan-300 dark:hover:border-cyan-500/30 transition-all text-slate-800 dark:text-white w-full md:w-auto shadow-sm dark:shadow-none">
                <Mail className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mr-3" />
                narayankfiles@gmail.com
              </a>
              <a href="tel:+918421077590" className="flex items-center px-6 py-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 hover:border-cyan-300 dark:hover:border-cyan-500/30 transition-all text-slate-800 dark:text-white w-full md:w-auto shadow-sm dark:shadow-none">
                <Phone className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mr-3" />
                +91 8421077590
              </a>
              <div className="flex items-center px-6 py-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white w-full md:w-auto shadow-sm dark:shadow-none transition-colors">
                <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mr-3" />
                Chhatrapati Sambhajinagar
              </div>
            </div>

            <div className="flex justify-center space-x-6 mb-10">
              <a href="https://github.com/narayankfiles-creator" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                <GithubIcon className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/narayan-kshirsagar-19a845283" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <LinkedinIcon className="w-6 h-6" />
              </a>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent w-full mb-8 transition-colors"></div>
            
            <p className="text-slate-500 dark:text-slate-500 text-sm transition-colors">
              © {new Date().getFullYear()} Narayan Kshirsagar. Built with React & Tailwind CSS.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;