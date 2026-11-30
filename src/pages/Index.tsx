
import { useEffect, useState } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Navigation from '@/components/Navigation';
import { portfolioContent, type Language } from '@/data/portfolio';
import { useLocation, useNavigate } from 'react-router-dom';

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const routeLanguage: Language = location.pathname === '/en' ? 'en' : 'es';
  const [language, setLanguage] = useState<Language>(routeLanguage);

  useEffect(() => {
    setLanguage(routeLanguage);
  }, [routeLanguage]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const isEnglish = language === 'en';
    const canonicalPath = isEnglish ? '/en' : '/';
    const canonicalUrl = `https://portfoliobvy.vercel.app${canonicalPath}`;
    const title = isEnglish
      ? 'Bayron Villanea | Software Developer in Costa Rica'
      : 'Bayron Villanea | Desarrollador Frontend en Costa Rica';
    const description = isEnglish
      ? 'Bayron Villanea is a Computer Engineering student and software developer in Costa Rica. Explore his projects, experience and web technologies.'
      : 'Soy Bayron Villanea, estudiante de Ingeniería en Computación y desarrollador frontend en Costa Rica. Explora mis proyectos, experiencia y tecnologías web.';

    document.documentElement.lang = isEnglish ? 'en' : 'es-CR';
    document.title = title;

    const setMeta = (selector: string, attribute: 'name' | 'property', value: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`${selector}[${attribute}="${value}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    const setLink = (rel: string, hreflang: string | null, href: string) => {
      const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
      let element = document.head.querySelector<HTMLLinkElement>(selector);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        if (hreflang) element.setAttribute('hreflang', hreflang);
        document.head.appendChild(element);
      }
      element.href = href;
    };

    setMeta('meta', 'name', 'description', description);
    setMeta('meta', 'property', 'og:title', title);
    setMeta('meta', 'property', 'og:description', description);
    setMeta('meta', 'property', 'og:url', canonicalUrl);
    setMeta('meta', 'property', 'og:locale', isEnglish ? 'en_US' : 'es_CR');
    setMeta('meta', 'name', 'twitter:title', title);
    setMeta('meta', 'name', 'twitter:description', description);
    setLink('canonical', null, canonicalUrl);
    setLink('alternate', 'es-CR', 'https://portfoliobvy.vercel.app/');
    setLink('alternate', 'en', 'https://portfoliobvy.vercel.app/en');
    setLink('alternate', 'x-default', 'https://portfoliobvy.vercel.app/');
  }, [language]);

  const changeLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    navigate(nextLanguage === 'en' ? '/en' : '/');
  };

  return (
    <div
      className={`min-h-screen bg-background text-foreground transition-opacity duration-700 ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Navigation language={language} onChangeLanguage={changeLanguage} />
      <main>
        <Hero language={language} onChangeLanguage={changeLanguage} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Contact language={language} />
      </main>
      <footer className="border-t border-border bg-background/90">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>{portfolioContent[language].contact.footer}</p>
          <p>© 2026 Bayron Villanea</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
