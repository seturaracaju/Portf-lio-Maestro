import React, { useEffect, useRef, useState } from 'react';
import { 
  Mail, 
  MessageCircle, 
  ArrowRight,
  Bot,
  FileSearch,
  LayoutDashboard,
  Building2,
  Workflow,
  Clock,
  MessageSquare,
  Shield,
  BarChart3,
  Lightbulb,
  Instagram,
  Mic,
  BookOpen,
  Smartphone,
  AlertCircle,
  User,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Section } from './components/Section';
import { 
  HEADER_INFO, 
  ABOUT_TEXT, 
  PORTFOLIO_PROJECTS, 
  CONSULTING_IDEAS,
  SCHOOL_CONTEXT_ITEMS,
  METHODOLOGY_ITEMS, 
  CONTACT_INFO, 
  FOOTER_QUOTE 
} from './constants';

// --- Icon Mapping Helper ---
const getIcon = (iconName: string, className: string) => {
  const icons: Record<string, React.ReactNode> = {
    Bot: <Bot className={className} />,
    FileSearch: <FileSearch className={className} />,
    LayoutDashboard: <LayoutDashboard className={className} />,
    Building2: <Building2 className={className} />,
    Workflow: <Workflow className={className} />,
    Clock: <Clock className={className} />,
    MessageSquare: <MessageSquare className={className} />,
    Shield: <Shield className={className} />,
    BarChart3: <BarChart3 className={className} />,
    Lightbulb: <Lightbulb className={className} />,
    Mic: <Mic className={className} />,
    BookOpen: <BookOpen className={className} />,
    Smartphone: <Smartphone className={className} />,
    AlertCircle: <AlertCircle className={className} />,
    User: <User className={className} />,
  };
  return icons[iconName] || <Lightbulb className={className} />;
};

// --- Particle Background Component ---
const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(window.innerWidth / 20, 60); 
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.2, 
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 2 + 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#94a3b8'; 
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.strokeStyle = `rgba(148, 163, 184, ${0.1 - dist/100 * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full opacity-30 pointer-events-none z-0"
    />
  );
};

// --- Scroll Reveal Hook ---
const useOnScreen = (ref: React.RefObject<HTMLElement>, threshold = 0.1) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, threshold]);

  return isIntersecting;
};

// --- Scroll Reveal Wrapper Component ---
const ScrollReveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref);

  return (
    <div
      ref={ref}
      style={{ 
        transitionDelay: `${delay}ms`,
        opacity: onScreen ? 1 : 0,
        transform: onScreen ? 'translateY(0)' : 'translateY(40px)',
      }}
      className={`transition-all duration-1000 ease-out ${className}`}
    >
      {children}
    </div>
  );
};

// Simple fade-in for Hero
const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => (
  <div 
    className={`opacity-0 animate-fade-in-up ${className}`} 
    style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
  >
    {children}
  </div>
);

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  // Retrieve the WhatsApp URL dynamically from constants for consistency
  const whatsappUrl = CONTACT_INFO.find(c => c.type === 'whatsapp')?.href || "#contato";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen flex flex-col font-sans text-institution-800 selection:bg-blue-200 bg-institution-50 relative overflow-x-hidden">
      
      {/* Background Gradients for body */}
      <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-br from-white via-institution-50 to-institution-100 -z-10"></div>
      
      <ParticleBackground />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className={`
            flex justify-between items-center px-6 py-4 rounded-full transition-all duration-500
            ${scrolled 
              ? 'glass-panel shadow-sm text-institution-900' 
              : 'bg-black/20 backdrop-blur-sm border border-white/10 text-white'}
          `}>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg tracking-tight leading-none">S.H.</span>
              <span className={`text-[10px] font-medium tracking-wide ${scrolled ? 'text-institution-500' : 'text-blue-100/80'}`}>Maestro da IA</span>
            </div>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-semibold uppercase tracking-wider transition-colors ${scrolled ? 'text-institution-600 hover:text-institution-900' : 'text-white/80 hover:text-white'}`}
            >
              Iniciar Conversa
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section (DARK & ELEGANT) */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center px-6 pt-20 overflow-hidden bg-institution-900">
        
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop" 
            alt="Conexões tecnológicas em fundo escuro" 
            className="w-full h-full object-cover opacity-60"
          />
          {/* Gradient Overlay to fade into white content below */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-institution-900/60 to-institution-50"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <FadeIn delay={100}>
            <a 
              href="https://instagram.com/omaestrodaia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md shadow-sm mb-8 hover:bg-white/20 transition-all cursor-pointer group"
            >
              <Instagram className="w-3 h-3 text-white group-hover:scale-110 transition-transform" />
              <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-white">@omaestrodaia</span>
            </a>
          </FadeIn>
          
          <FadeIn delay={300}>
            {/* COR DA FONTE ALTERADA PARA AMARELO (AMBER-400) */}
            <h1 className="text-5xl md:text-7xl font-sans font-light text-amber-400 tracking-tight mb-6 drop-shadow-2xl">
              {HEADER_INFO.name}
            </h1>
          </FadeIn>
          
          <FadeIn delay={500}>
            <p className="text-xl md:text-2xl text-blue-100/90 font-serif italic max-w-3xl mx-auto leading-relaxed mb-10 font-light">
              {HEADER_INFO.tagline}
            </p>
          </FadeIn>

           <FadeIn delay={700}>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 mx-auto rounded-full mb-8 opacity-80 shadow-[0_0_15px_rgba(251,191,36,0.4)]"></div>
            <p className="text-sm md:text-base text-institution-800 font-bold tracking-wide uppercase drop-shadow-sm pb-10">
              {HEADER_INFO.subtitle}
            </p>
          </FadeIn>

        </div>
      </section>

      {/* 2. Sobre a Atuação */}
      <Section id="sobre" className="relative z-10 -mt-20">
        <ScrollReveal>
          <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-xl border border-white/60 bg-white/80 backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-institution-400 mb-2">Quem Sou</h2>
                <h3 className="text-2xl md:text-3xl font-serif text-institution-900 leading-tight">
                  Orquestrando tecnologia e resultados.
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-lg text-institution-700 leading-relaxed text-justify md:text-left whitespace-pre-line">
                  {ABOUT_TEXT}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* 3. Portfólio de Projetos (Core) */}
      <section id="projetos" className="w-full py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16 md:text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-serif text-institution-900 mb-4">Experiência Comprovada</h2>
              <p className="text-institution-500 max-w-2xl mx-auto">
                Soluções validadas em ambientes de alta complexidade, prontas para serem adaptadas.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-16">
            {PORTFOLIO_PROJECTS.map((project, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <div className="group relative bg-white rounded-3xl border border-institution-100 shadow-sm hover:shadow-xl hover:border-institution-200 transition-all duration-700 overflow-hidden flex flex-col lg:flex-row h-full">
                  
                  {/* Image Section */}
                  <div className="lg:w-4/12 relative h-64 lg:h-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-institution-100">
                    <div className="absolute inset-0 bg-institution-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out filter saturate-50 group-hover:saturate-100"
                    />
                    <div className="absolute top-4 left-4 z-20">
                       <span className="text-xs font-bold uppercase tracking-widest text-white bg-institution-900/80 backdrop-blur-sm px-3 py-1 rounded-full">
                          {project.category}
                       </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:w-8/12 flex flex-col justify-between bg-gradient-to-br from-white to-institution-50/20">
                    
                    {/* Top: Description of the actual product */}
                    <div className="p-8 md:p-10 pb-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white rounded-lg text-institution-600 border border-institution-100 shadow-sm">
                          {getIcon(project.icon, "w-5 h-5")}
                        </div>
                        <h3 className="text-2xl font-serif font-medium text-institution-900">
                          {project.title}
                        </h3>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8 mb-4">
                        <div className="space-y-2">
                           <span className="text-xs font-bold text-red-400 uppercase tracking-wide flex items-center gap-1">
                             A Dor Original
                           </span>
                           <p className="text-institution-600 text-sm leading-relaxed border-l-2 border-red-100 pl-3">
                             {project.problem}
                           </p>
                        </div>
                        <div className="space-y-2">
                           <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide flex items-center gap-1">
                             A Solução Técnica
                           </span>
                           <p className="text-institution-800 text-sm leading-relaxed font-medium border-l-2 border-emerald-100 pl-3">
                             {project.solution}
                           </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Context Application (Clearly separated) */}
                    <div className="mt-auto px-8 md:px-10 py-6 bg-blue-50/50 border-t border-blue-100">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                         <div className="mt-1 text-blue-600 bg-white p-1.5 rounded-full border border-blue-100 shadow-sm">
                            <Lightbulb className="w-4 h-4" />
                         </div>
                         <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Aplicação no Colégio Luz</span>
                            <p className="text-institution-700 text-base leading-relaxed italic font-serif">
                              "{project.schoolContext}"
                            </p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. A Visão do Maestro (Ideas) */}
      <section className="w-full py-24 bg-gradient-to-b from-institution-50 to-white relative z-10 border-t border-white">
        <div className="max-w-6xl mx-auto px-6">
           <div className="mb-16 md:text-center">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4 border border-blue-100">
                <Sparkles className="w-3 h-3" />
                <span>Proatividade</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-institution-900 mb-4">A Visão do Maestro para o Colégio Luz</h2>
              <p className="text-institution-500 max-w-2xl mx-auto">
                Durante nossa conversa, mapeei algumas oportunidades iniciais de como a tecnologia pode encantar pais e aliviar professores.
              </p>
            </ScrollReveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {CONSULTING_IDEAS.map((idea, index) => (
               <ScrollReveal key={index} delay={index * 100}>
                 <div className="bg-white p-8 rounded-2xl border border-institution-100 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col sm:flex-row items-start gap-5 group">
                    <div className="p-4 bg-institution-50 text-blue-600 rounded-2xl shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                       {getIcon(idea.icon, "w-6 h-6")}
                    </div>
                    <div>
                       <h3 className="text-lg font-bold text-institution-900 mb-2">{idea.title}</h3>
                       <p className="text-institution-600 text-sm leading-relaxed">{idea.description}</p>
                    </div>
                 </div>
               </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Conexão com a Escola */}
      <section className="w-full py-24 bg-institution-900 text-white relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        {/* Abstract shapes for visual interest - DESATURATED FOR HARMONY */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-institution-600 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-institution-700 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
           <ScrollReveal>
             <div className="text-center mb-16">
              <h2 className="text-3xl font-serif mb-4">Filosofia de Trabalho</h2>
              <p className="text-institution-300 max-w-2xl mx-auto text-sm">
                Por que a consultoria personalizada é o melhor caminho para o Colégio Luz.
              </p>
            </div>
           </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCHOOL_CONTEXT_ITEMS.map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors duration-300 group">
                  <div className="mb-4 text-institution-300 group-hover:text-white transition-colors">
                    {getIcon(item.icon, "w-8 h-8")}
                  </div>
                  <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                  <p className="text-institution-400 text-sm leading-relaxed group-hover:text-institution-200 transition-colors">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Metodologia Simplificada (UNIFIED DARK THEME) */}
      <section id="metodologia" className="w-full py-24 bg-institution-900 relative z-10 overflow-hidden border-t border-white/5">
        {/* Background elements */}
        <div className="absolute top-0 right-0 p-12 opacity-5 transform rotate-12">
            <Shield className="w-64 h-64 text-white" />
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-20 text-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            
            {/* Header Text */}
            <div className="md:col-span-4 flex flex-col justify-center">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-10 h-1 bg-institution-400 rounded-full"></div>
                    <span className="text-institution-300 text-xs font-bold uppercase tracking-widest">Passo a Passo</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6 leading-tight">
                  Metodologia<br/>Consultiva
                </h2>
                <p className="text-institution-400 leading-relaxed text-lg mb-8">
                  A tecnologia sem direção é apenas custo. Meu processo garante que cada ferramenta tenha um propósito claro.
                </p>
                <div className="hidden md:block">
                  <a href="#contato" className="inline-flex items-center gap-2 text-white font-bold border-b border-institution-400 hover:text-institution-300 hover:border-institution-300 transition-colors pb-1">
                     Vamos começar? <ArrowRight className="w-4 h-4"/>
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Steps Grid */}
            <div className="md:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {METHODOLOGY_ITEMS.map((item, index) => (
                  <ScrollReveal key={index} delay={index * 100}>
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group h-full flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-4xl font-serif font-bold text-white/20 group-hover:text-white/40 transition-colors">
                          0{index + 1}
                        </span>
                        <div className="p-2 bg-white/5 rounded-full text-institution-200 group-hover:scale-110 transition-transform">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-institution-200 transition-colors">{item.title}</h3>
                      <p className="text-institution-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Contato */}
      <Section id="contato" className="z-10" centered>
        <ScrollReveal>
          <div className="glass-panel p-10 md:p-20 rounded-[2rem] shadow-lg border border-white/50 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif text-institution-900 mb-6">
                Vamos orquestrar essa transformação juntos?
              </h2>
              <p className="text-institution-600 mb-10 max-w-xl mx-auto">
                Estou pronto para ouvir a história do Colégio Luz e desenhar a solução ideal. Sem compromisso, apenas uma conversa franca.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                {CONTACT_INFO.map((contact, index) => (
                  <a 
                    key={index} 
                    href={contact.href}
                    target={contact.type === 'link' || contact.type === 'whatsapp' ? "_blank" : "_self"}
                    rel={contact.type === 'link' || contact.type === 'whatsapp' ? "noopener noreferrer" : ""}
                    className={`
                      flex items-center justify-center gap-3 px-8 py-4 rounded-xl border transition-all duration-300 font-medium
                      ${index === 0 
                        ? 'bg-institution-900 text-white border-institution-900 hover:bg-institution-800 shadow-md hover:shadow-lg' 
                        : 'bg-white text-institution-700 border-institution-200 hover:border-institution-400 hover:bg-institution-50'}
                    `}
                  >
                    {contact.type === 'email' && <Mail className="w-5 h-5" />}
                    {contact.type === 'whatsapp' && <MessageCircle className="w-5 h-5" />}
                    {contact.type === 'link' && <Instagram className="w-5 h-5" />}
                    {contact.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* 8. Footer */}
      <footer className="w-full bg-white py-12 px-6 border-t border-institution-100 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif text-lg text-institution-600 italic leading-relaxed mb-6">
            "{FOOTER_QUOTE}"
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-institution-400 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} Samuel Hipólito</span>
            <span className="w-1 h-1 rounded-full bg-institution-300"></span>
            <span>O Maestro da IA</span>
          </div>
        </div>
      </footer>

    </main>
  );
};

export default App;