
import React, { useState, useEffect, useRef } from 'react';
import {
  Instagram,
  MapPin,
  Calendar,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Brain,
  Heart,
  Users,
  Award,
  Star,
  HelpCircle
} from 'lucide-react';

// Authentic WhatsApp Brand Icon Component
const WhatsAppIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Google Icon Component
const GoogleIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    <path fill="none" d="M0 0h48v48H0z" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'services', 'about', 'testimonials', 'contact', 'faq'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navLinks = [
    { name: 'Início', id: 'home', href: '#home' },
    { name: 'Serviços', id: 'services', href: '#services' },
    { name: 'Sobre', id: 'about', href: '#about' },
    { name: 'FAQ', id: 'faq', href: '#faq' },
    { name: 'Contato', id: 'contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-heading font-bold tracking-tight text-brand-text-primary group">
          LUANA<span className="text-brand-accent group-hover:text-brand-highlight transition-colors">BALAROTI</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`relative text-sm font-medium transition-all duration-300 group ${activeSection === link.id ? 'text-brand-accent' : 'text-brand-text-primary hover:text-brand-accent/80'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-brand-accent transition-all duration-300 ${activeSection === link.id ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50'}`}></span>
            </a>
          ))}
          <a
            href="https://wa.me/5541984370165"
            target="_blank"
            className="px-6 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-bg font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 text-sm flex items-center shadow-lg shadow-brand-accent/10"
          >
            <WhatsAppIcon size={16} className="mr-2" />
            Agendar Consulta
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brand-text-primary p-2 focus:outline-none transition-transform active:scale-90"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass shadow-2xl animate-fade-in border-t border-white/5 h-[calc(100vh-64px)] bg-brand-bg/98">
          <div className="flex flex-col p-8 space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-2xl font-heading font-medium border-b border-white/5 pb-4 transition-colors ${activeSection === link.id ? 'text-brand-accent border-brand-accent/30' : 'text-brand-text-primary'}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/5541984370165"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-5 bg-brand-accent text-brand-bg font-bold rounded-2xl flex items-center justify-center shadow-lg shadow-brand-accent/20 transform active:scale-95 transition-transform mt-4"
            >
              <WhatsAppIcon size={20} className="mr-2" />
              Agendar via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Ticker = () => {
  const items = [
    "Terapia Relacional Sistêmica",
    "Neuropsicologia",
    "Avaliação Psicológica",
    "Sessões Online & Presenciais",
    "Curitiba/PR",
    "CRP 08/45887"
  ];

  return (
    <div className="bg-brand-ticker overflow-hidden py-5 border-y border-white/5">
      <div className="flex animate-scroll whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center mx-10">
            <span className="text-brand-accent/60 mr-4 text-xl">✦</span>
            <span className="text-brand-text-secondary font-medium tracking-widest text-xs uppercase">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center z-10">
        <div className="space-y-10">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-brand-accent animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sessões Online e Presenciais</span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
            Para te ajudar a <br />
            <span className="text-brand-accent italic font-light">viver com mais leveza.</span>
          </h1>

          <p className="text-xl text-brand-text-secondary max-w-lg leading-relaxed font-light">
            Te ajudo a entender seus padrões relacionais através da Terapia Sistêmica e Avaliação Psicológica profunda.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <a
              href="https://wa.me/5541984370165"
              className="flex items-center justify-center px-10 py-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-bg font-bold rounded-full transition-all shadow-[0_20px_40px_rgba(210,161,136,0.2)] group"
            >
              <WhatsAppIcon className="mr-3 group-hover:rotate-12 transition-transform" size={20} />
              Agendar Consulta
            </a>
            <a
              href="#services"
              className="flex items-center justify-center px-10 py-5 border border-white/10 hover:border-brand-accent/30 text-brand-text-primary font-medium rounded-full transition-all hover:bg-white/5"
            >
              Meus Serviços
            </a>
          </div>
        </div>

        <div className="relative mt-12 md:mt-0">
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,rgba(210,161,136,0.08)_0%,transparent_70%)] rounded-full"></div>
          <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl aspect-[4/5] max-w-md mx-auto transition-all duration-700">
            <img
              src="/luana-perfil-1.jpg"
              alt="Luana Balaroti"
              className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute bottom-0 left-0 w-full p-8 glass border-t border-white/10">
              <p className="font-heading font-bold text-2xl tracking-tight">Luana Balaroti</p>
              <div className="flex justify-between items-center mt-1">
                <p className="text-brand-text-secondary text-sm">Psicóloga Sistêmica</p>
                <p className="text-brand-accent font-bold text-xs uppercase tracking-widest">CRP 08/45887</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Users className="text-brand-accent" size={36} />,
      title: "Psicoterapia Sistêmica",
      description: "Um olhar voltado para suas relações e contextos, auxiliando na compreensão de padrões geracionais e emocionais para mudanças sustentáveis.",
      tag: "Relacional"
    },
    {
      icon: <Brain className="text-brand-accent" size={36} />,
      title: "Avaliação Psicológica",
      description: "Uso de testes científicos como a Tabela WAIS para identificar perfis cognitivos e emocionais, fundamentais para diagnósticos precisos.",
      tag: "Científico"
    },
    {
      icon: <Award className="text-brand-accent" size={36} />,
      title: "Neuropsicologia",
      description: "Estudo das funções cerebrais e seu impacto no comportamento e cognição, essencial para compreensão de transtornos e reabilitação.",
      tag: "Especializado"
    }
  ];

  return (
    <section id="services" className="py-32 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-5">Áreas de Atuação</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight">Especialidades para o seu <br /> <span className="text-brand-highlight italic font-light">bem-estar integral.</span></h3>
          </div>
          <p className="text-brand-text-secondary text-lg max-w-sm font-light">
            Uma abordagem que une ciência e sensibilidade para acolher cada história de forma única e profissional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-10 bg-brand-card rounded-[2.5rem] border border-white/5 hover:border-brand-accent/20 transition-all duration-700 hover:-translate-y-3 flex flex-col h-full shadow-xl hover:shadow-brand-accent/5"
            >
              <div className="mb-8 p-5 bg-brand-bg rounded-[1.5rem] group-hover:bg-brand-accent/10 transition-colors inline-block w-fit">
                {service.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/60 mb-3 block">{service.tag}</span>
              <h4 className="text-2xl font-bold mb-5 group-hover:text-brand-accent transition-colors">{service.title}</h4>
              <p className="text-brand-text-secondary leading-relaxed mb-10 flex-grow font-light">
                {service.description}
              </p>
              <div className="pt-6 border-t border-white/5">
                <a href="https://wa.me/5541984370165" className="inline-flex items-center text-brand-text-primary font-bold text-sm hover:text-brand-accent transition-all group/link">
                  Consultar disponibilidade <ChevronRight className="ml-2 text-brand-accent group-hover/link:translate-x-2 transition-transform" size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-20 items-center">
        <div className="md:col-span-5 relative">
          <div className="aspect-[3/4] rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl">
            <img
              src="/luana-perfil-2.jpg"
              alt="Luana em atendimento"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 p-10 glass rounded-[2rem] border border-white/10 hidden lg:block max-w-[240px] shadow-2xl">
            <p className="text-brand-accent font-bold text-5xl mb-2 tracking-tighter">+330</p>
            <p className="text-brand-text-secondary text-xs font-medium leading-relaxed uppercase tracking-wider">Vidas transformadas por meio do atendimento clínico.</p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em]">Minha Trajetória</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-[1.15]">
              Uma abordagem que honra a sua <span className="text-brand-accent italic font-light">individualidade.</span>
            </h3>
          </div>

          <div className="space-y-8 text-brand-text-secondary text-lg leading-relaxed font-light">
            <p>
              Sou psicóloga graduada com foco em Terapia Relacional Sistêmica, um olhar que considera o ser humano como parte integrante de sistemas complexos e dinâmicos.
            </p>
            <p>
              Acredito que a terapia é um espaço sagrado de descoberta. Através da Neuropsicologia e Avaliação Psicológica, trago o rigor científico necessário para que seu processo de autoconhecimento seja seguro e eficaz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 py-4">
            <div className="flex items-center space-x-5 group">
              <div className="p-4 bg-brand-accent/10 rounded-2xl group-hover:bg-brand-accent group-hover:text-brand-bg transition-all duration-500">
                <Heart size={24} />
              </div>
              <div>
                <p className="font-bold text-brand-text-primary text-lg">Humanização</p>
                <p className="text-xs text-brand-text-secondary/70 uppercase tracking-widest mt-1">Acolhimento real</p>
              </div>
            </div>
            <div className="flex items-center space-x-5 group">
              <div className="p-4 bg-brand-accent/10 rounded-2xl group-hover:bg-brand-accent group-hover:text-brand-bg transition-all duration-500">
                <Brain size={24} />
              </div>
              <div>
                <p className="font-bold text-brand-text-primary text-lg">Rigores Técnicos</p>
                <p className="text-xs text-brand-text-secondary/70 uppercase tracking-widest mt-1">Base científica</p>
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-wrap gap-6">
            <a
              href="https://www.instagram.com/psi.luanabalaroti"
              target="_blank"
              className="inline-flex items-center space-x-3 text-brand-text-primary hover:text-brand-accent transition-all font-bold group"
            >
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent/50 transition-colors">
                <Instagram size={20} />
              </div>
              <span className="border-b border-white/20 group-hover:border-brand-accent pb-0.5">@psi.luanabalaroti</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Mariana Silva",
      text: "A Luana me ajudou a entender padrões familiares que eu nem percebia. A terapia sistêmica foi um divisor de águas na minha forma de me relacionar com meus pais.",
      role: "Psicoterapia Individual",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Ricardo Mendes",
      text: "Fiz a avaliação neuropsicológica e o processo foi extremamente profissional. O relatório detalhado me deu a clareza que eu precisava para seguir adiante.",
      role: "Avaliação Psicológica",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Carla Toledo",
      text: "Sempre me senti muito acolhida nas sessões. A Luana consegue unir o conhecimento técnico com uma sensibilidade única. Recomendo imensamente seu trabalho.",
      role: "Atendimento Online",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    }
  ];

  return (
    <section id="testimonials" className="py-32 relative bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-5">
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
            <GoogleIcon size={16} />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-text-secondary">Feedback dos Pacientes</span>
          </div>
          <h3 className="text-4xl md:text-6xl font-bold leading-tight">Vozes de quem <br /> <span className="text-brand-accent italic font-light">confia no processo.</span></h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group relative p-12 bg-brand-card rounded-[3rem] border border-white/5 hover:border-brand-accent/20 transition-all duration-700 shadow-2xl flex flex-col h-full"
            >
              <div className="flex flex-col items-center -mt-24 mb-10">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-8 border-brand-card shadow-2xl transition-transform duration-700 group-hover:scale-105">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow-lg border border-gray-100 scale-90">
                    <GoogleIcon size={16} />
                  </div>
                </div>

                <div className="flex mt-6 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>

              <div className="flex-grow flex flex-col justify-between text-center">
                <p className="text-brand-text-secondary leading-relaxed italic text-lg mb-10 font-light">
                  "{review.text}"
                </p>
                <div className="pt-8 border-t border-white/5">
                  <p className="font-bold text-brand-text-primary text-xl tracking-tight">{review.name}</p>
                  <p className="text-[10px] text-brand-accent/60 font-bold uppercase tracking-[0.2em] mt-2">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-brand-card">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        <div className="bg-brand-bg rounded-[4rem] p-6 md:p-24 border border-white/5 relative overflow-hidden shadow-inner">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

          <div className="grid md:grid-cols-2 gap-20 items-center relative z-10">
            <div className="space-y-10">
              <h2 className="text-4xl md:text-7xl font-bold leading-[1.1] tracking-tight">Dê o primeiro passo para sua <span className="text-brand-accent italic font-light">leveza.</span></h2>
              <p className="text-brand-text-secondary text-xl font-light leading-relaxed">
                Estou disponível para atendimentos online em todo o mundo e presenciais em Curitiba/PR. Vamos iniciar sua jornada?
              </p>

              <div className="space-y-8 pt-4">
                <div className="flex items-center space-x-6 group">
                  <div className="w-16 h-16 rounded-3xl bg-brand-ticker flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform shadow-lg border border-white/5">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-text-secondary font-bold uppercase tracking-[0.2em] mb-1">Localização</p>
                    <p className="text-brand-text-primary text-xl font-medium">Curitiba, PR • Atendimento Global Online</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-16 h-16 rounded-3xl bg-brand-ticker flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform shadow-lg border border-white/5">
                    <Calendar size={28} />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-text-secondary font-bold uppercase tracking-[0.2em] mb-1">Agenda</p>
                    <p className="text-brand-text-primary text-xl font-medium">Horários Flexíveis • Sob Agendamento</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-card p-8 sm:p-12 rounded-[3rem] border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.4)] space-y-10">
              <div className="text-center space-y-5">
                <div className="inline-block p-6 bg-green-500/10 rounded-full text-green-500 mb-2">
                  <WhatsAppIcon size={48} />
                </div>
                <h4 className="text-3xl font-bold tracking-tight">Agendamento via WhatsApp</h4>
                <p className="text-brand-text-secondary font-light">A forma mais direta de tirar dúvidas e reservar seu horário.</p>
              </div>

              <a
                href="https://wa.me/5541984370165"
                target="_blank"
                className="w-full flex items-center justify-center py-6 bg-green-600 hover:bg-green-700 text-white font-bold rounded-3xl transition-all shadow-[0_20px_50px_rgba(22,163,74,0.3)] hover:shadow-[0_25px_60px_rgba(22,163,74,0.5)] transform hover:-translate-y-1 active:scale-95 text-xl"
              >
                Conversar Agora
              </a>

              <p className="text-center text-[10px] text-brand-text-secondary/50 font-bold uppercase tracking-[0.3em]">
                Retorno priorizado em até 24h
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center space-y-3">
            <h3 className="text-4xl font-bold">Onde estou localizada</h3>
            <p className="text-brand-text-secondary italic font-light">Curitiba, Paraná • Edifício Corporativo Central</p>
          </div>

          <div className="relative w-full h-[550px] rounded-[3.5rem] overflow-hidden border border-white/10 shadow-3xl group bg-brand-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115348.67568128264!2d-49.35923838275323!3d-25.432675975510093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce353517037d5%3A0x600001db20fd2830!2sCuritiba%2C%20PR!5e0!3m2!1spt-BR!2sbr!4v1716301234567!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.5) invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(1.1)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Luana Balaroti em Curitiba"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[15px] border-brand-card rounded-[3.5rem]"></div>
          </div>

          <div className="flex justify-center">
            <a
              href="https://maps.app.goo.gl/uXv7M5T6M9FfK8tA7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-brand-accent hover:text-brand-highlight transition-all flex items-center gap-2 group"
            >
              Ver rota no Google Maps <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQItem: React.FC<{ question: string; answer: string; index: number; sectionVisible: boolean }> = ({ question, answer, index, sectionVisible }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`transition-all duration-[1000ms] border-b border-white/5 last:border-0 ${isOpen ? 'bg-white/[0.03] -mx-6 px-6 rounded-[2.5rem]' : ''} ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-9 flex justify-between items-center text-left group transition-all"
      >
        <span className={`text-xl md:text-2xl font-heading font-semibold transition-all duration-500 ${isOpen ? 'text-brand-accent translate-x-2' : 'text-brand-text-primary group-hover:text-brand-accent/80'}`}>
          {question}
        </span>
        <div className={`flex-shrink-0 ml-6 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-brand-accent text-brand-bg rotate-180 scale-110 shadow-xl' : 'bg-brand-ticker text-brand-accent group-hover:scale-105'}`}>
          <ChevronDown size={24} />
        </div>
      </button>
      <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.3,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-10' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className={`transition-all duration-1000 ease-out transform ${isOpen ? 'translate-y-0 scale-100 blur-0' : 'translate-y-8 scale-95 blur-md'}`}>
            <p className="text-brand-text-secondary leading-relaxed font-body text-lg md:text-xl font-light">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const faqs = [
    {
      question: "Como funciona a primeira sessão?",
      answer: "A primeira sessão é um momento de acolhimento mútuo. Vamos conversar sobre o que te trouxe à terapia, seus objetivos iniciais e como minha abordagem sistêmica pode auxiliar no seu desenvolvimento e entendimento de padrões relacionais."
    },
    {
      question: "Atende convênios médicos?",
      answer: "Atendo exclusivamente de forma particular, o que garante maior sigilo e personalização do tratamento. Forneço recibos detalhados para solicitação de reembolso junto ao seu plano de saúde, conforme a legislação vigente."
    },
    {
      question: "Qual a duração e frequência das sessões?",
      answer: "As sessões têm duração padrão de 50 minutos. A frequência é geralmente semanal, permitindo um ritmo constante de evolução e suporte emocional, podendo ser reavaliada ao longo do processo terapêutico."
    },
    {
      question: "Como funciona o atendimento online?",
      answer: "O atendimento online é realizado via plataformas de vídeo seguras e privativas. Você só precisa de um local calmo, conexão estável e fones de ouvido para mantermos a mesma qualidade e profundidade do presencial."
    },
    {
      question: "O que é a Avaliação Psicológica com a Tabela WAIS?",
      answer: "É um procedimento científico rigoroso para avaliar o perfil cognitivo. É essencial para diagnósticos precisos de TDAH, dificuldades de aprendizagem em adultos e planejamento de reabilitação neuropsicológica focada."
    }
  ];

  return (
    <section id="faq" ref={sectionRef} className="py-32 relative overflow-hidden bg-brand-bg">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 space-y-6">
          <h2 className={`text-xs font-bold text-brand-accent uppercase tracking-[0.4em] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>Esclarecimentos</h2>
          <h3 className={`text-4xl md:text-7xl font-bold transition-all duration-1000 delay-150 flex items-center justify-center gap-5 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span>Dúvidas <span className="text-brand-accent italic font-light">Frequentes</span></span>
            <div className="relative group/tooltip inline-flex items-center">
              <HelpCircle
                size={28}
                className="text-brand-accent/40 group-hover/tooltip:text-brand-accent transition-all cursor-help"
              />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-5 w-56 p-4 glass border border-white/10 rounded-2xl text-[11px] text-brand-text-secondary leading-relaxed opacity-0 group-hover/tooltip:opacity-100 transition-all duration-500 pointer-events-none shadow-3xl scale-90 group-hover/tooltip:scale-100 origin-bottom">
                Conteúdo preparado para esclarecer os pontos fundamentais sobre o início do processo terapêutico.
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-[10px] border-transparent border-t-brand-card/90"></div>
              </div>
            </div>
          </h3>
          <p className={`text-brand-text-secondary text-xl max-w-2xl mx-auto pt-2 font-light transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            Informações essenciais para você se sentir seguro ao iniciar sua jornada de autoconhecimento.
          </p>
        </div>

        <div className={`bg-brand-card rounded-[3.5rem] p-6 md:p-12 border border-white/5 shadow-3xl relative overflow-hidden transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-98'}`}>
          <div className="divide-y divide-white/5">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                index={index}
                sectionVisible={isVisible}
              />
            ))}
          </div>
        </div>

        <div className={`mt-20 text-center transition-all duration-1000 delay-[1000ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent w-full max-w-md mb-14"></div>
          <p className="text-brand-text-secondary mb-8 italic text-lg font-light">Ainda tem alguma dúvida pontual sobre o atendimento?</p>
          <a
            href="https://wa.me/5541984370165"
            className="group relative inline-flex items-center justify-center px-12 py-6 bg-brand-accent hover:bg-brand-accent-hover text-brand-bg font-bold rounded-full transition-all duration-500 shadow-[0_20px_50px_rgba(210,161,136,0.3)] transform hover:-translate-y-2"
          >
            Falar comigo agora <WhatsAppIcon size={22} className="ml-4 group-hover:scale-110 group-hover:rotate-6 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

const WhatsAppFloat = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Aparecer quando o usuário rolar mais de 70% da página ou estiver perto do final (últimos 800px)
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      const isNearEnd = scrollY + windowHeight > fullHeight - 800;
      setIsVisible(isNearEnd);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="https://wa.me/5541984370165"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-[60] flex items-center justify-center group transition-all duration-700 ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-50 translate-y-10 pointer-events-none'}`}
      aria-label="Falar no WhatsApp"
    >
      <span className="absolute inline-flex h-full w-full rounded-xl bg-green-500 opacity-20 animate-ping group-hover:animate-none"></span>
      <div className="relative p-3.5 bg-[#25D366] text-white rounded-xl shadow-[0_15px_30px_rgba(37,211,102,0.3)] transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 active:scale-95">
        <WhatsAppIcon size={22} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 glass border border-white/10 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 pointer-events-none">
          Conversar agora
        </span>
      </div>
    </a>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-brand-bg relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left space-y-3">
          <p className="text-3xl font-heading font-bold tracking-tighter">LUANA BALAROTI</p>
          <p className="text-sm text-brand-text-secondary font-light tracking-wide italic">Facilitando processos de vida com mais leveza e consciência.</p>
        </div>

        <div className="flex space-x-8">
          <a href="https://www.instagram.com/psi.luanabalaroti" target="_blank" className="w-14 h-14 bg-brand-card rounded-2xl flex items-center justify-center hover:text-brand-accent hover:border-brand-accent/50 border border-white/5 transition-all shadow-xl">
            <Instagram size={28} />
          </a>
          <a href="https://wa.me/5541984370165" target="_blank" className="w-14 h-14 bg-brand-card rounded-2xl flex items-center justify-center hover:text-brand-accent hover:border-brand-accent/50 border border-white/5 transition-all shadow-xl">
            <WhatsAppIcon size={28} />
          </a>
        </div>

        <div className="text-center md:text-right space-y-2">
          <p className="text-xs text-brand-text-secondary font-bold uppercase tracking-[0.2em]">Registro Profissional: CRP 08/45887</p>
          <p className="text-[10px] text-brand-text-secondary/40 font-medium">© {new Date().getFullYear()} Luana Balaroti Psicologia. Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text-primary selection:bg-brand-accent selection:text-brand-bg overflow-x-hidden antialiased">
      <Navbar />
      <div className={hasMounted ? "animate-fade-in" : "opacity-0"}>
        <main>
          <Hero />
          <Ticker />
          <Services />
          <About />
          <Testimonials />
          <Contact />
          <FAQ />
        </main>
        <Footer />
      </div>
      <WhatsAppFloat />
    </div>
  );
};

export default App;
