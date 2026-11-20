import Footer from './components/Footer';
import Nav from './components/Nav';
import Nosotros from './components/Nosotros';
import PorQue from './components/PorQue';
import Servicios from './components/Servicios';
import Contact from './components/client/Contact';
import Header from './components/client/Header';
import { InteractiveProvider } from './components/client/interactive-context';
import Analytics from './components/client/Analytics';
import ScrollAnimations from './components/client/ScrollAnimations';
import { getRequestLanguage } from './lib/language';

export default async function Page() {
  const language = await getRequestLanguage();

  return (
    <InteractiveProvider initialLanguage={language}>
      <Analytics />
      <ScrollAnimations />
      <Nav language={language} />
      <Header />
      <Servicios language={language} />
      <PorQue language={language} />
      <Nosotros language={language} />
      <Contact />
      <Footer />
    </InteractiveProvider>
  );
}
