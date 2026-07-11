"use client"
import Hero from './Hero/Hero';
import BackgroundSHDR from './Background/BackgroundSHDR';
import NavBar from './components/Folder/Navbar';
import RevealOnScroll from './customHooks/RevealOnScroll';

import { lazy, useEffect } from 'react';

const AboutMe = lazy(() => import('./AboutMe/AboutMe'));
const Contact = lazy(() => import('./ContactMe/Contactme'));
const SkillProject = lazy(() => import('./SkillProject/SkillProject'));

export default function Home() {
  useEffect(() => {
    const scrollContainer = document.querySelector<HTMLElement>('main');

    if (!scrollContainer) return;

    const sectionElements = Array.from(scrollContainer.querySelectorAll<HTMLElement>('section[id]'));

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        let activeSection: Element | null = null;
        let maxRatio = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            activeSection = entry.target;
          }
        });

        if (activeSection) {
          const nextHash = `#${(activeSection as HTMLElement).id}`;

          if (window.location.hash !== nextHash) {
            window.history.replaceState(null, '', nextHash);
          }
        }
      },
      {
        root: scrollContainer,
        threshold: [0.25, 0.5, 0.75, 1],
      }
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
  <main className="h-screen overflow-y-scroll overflow-x-hidden snap-y snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
    
    <section className="h-screen w-full snap-start" id='home'>
        <NavBar />
        <Hero />
    </section>

    <section className="h-screen w-full snap-start" id='bio'>
        <RevealOnScroll>
         <AboutMe />
        </RevealOnScroll>
      
    </section>
    <section className="h-screen w-full snap-start" id ='skills'>
      <RevealOnScroll>
        <SkillProject />
      </RevealOnScroll>
    </section>

    <section className="h-screen w-full snap-start" id='contact'>
      <RevealOnScroll>
        <Contact />
      </RevealOnScroll>
    </section>

    <BackgroundSHDR />
  </main>
);
}
