import { useEffect, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { AthletesSection } from './components/AthletesSection';
import { BlueprintRail } from './components/BlueprintRail';
import { EquipmentShowcaseDashboard } from './components/EquipmentShowcaseDashboard';
import { Footer } from './components/Footer';
import { GovernanceSection } from './components/GovernanceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KnowledgeSections } from './components/KnowledgeSections';
import { LeadershipSection } from './components/LeadershipSection';
import { ModulesSection } from './components/ModulesSection';
import { NewsSection } from './components/NewsSection';
import { PassportGeneratorSection } from './components/PassportGeneratorSection';
import { RoadmapSection } from './components/RoadmapSection';
import { RolesSection } from './components/RolesSection';
import { ThreeDTrainingSection } from './components/ThreeDTrainingSection';
import { Workbench } from './components/Workbench';
import {
  AthletePassportProfile,
  buildPresetPassportFromAthlete,
} from './data/passportData';
import { AthleteRecord, LOCALE_COPY, LanguageCode } from './data/ptfData';

const SECTION_IDS = [
  'equipment-showcase',
  'leadership',
  'training-3d',
  'workbench',
  'domain-poomsae',
  'domain-kyorugi',
  'domain-virtual',
  'domain-ir',
  'domain-coaches',
  'roles',
  'athletes',
  'passport-generator',
  'news',
  'modules',
  'governance',
  'architecture',
  'roadmap',
];

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [activeSection, setActiveSection] = useState<string>('training-3d');
  const [generatorTargetProfile, setGeneratorTargetProfile] =
    useState<AthletePassportProfile | null>(null);
  const copy = LOCALE_COPY[lang];

  const handleOpenInGenerator = (athlete: AthleteRecord) => {
    setGeneratorTargetProfile(buildPresetPassportFromAthlete(athlete));
    const el = document.getElementById('passport-generator');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    document.documentElement.dir = copy.dir;
    document.documentElement.lang = lang;
  }, [copy.dir, lang]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div dir={copy.dir} className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header copy={copy} lang={lang} onChangeLang={setLang} activeSection={activeSection} />

      <main id="top" className="flex-1">
        <EquipmentShowcaseDashboard />
        <Hero copy={copy} />

        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <BlueprintRail copy={copy} activeSection={activeSection} />

            <div className="lg:col-span-9 flex flex-col gap-20">
              <LeadershipSection />
              <ThreeDTrainingSection />
              <Workbench />
              <KnowledgeSections />
              <RolesSection />
              <AthletesSection onOpenInGenerator={handleOpenInGenerator} />
              <PassportGeneratorSection externalSelectedProfile={generatorTargetProfile} />
              <NewsSection />
              <ModulesSection />
              <GovernanceSection />
              <ArchitectureSection />
              <RoadmapSection />
            </div>
          </div>
        </section>
      </main>

      <Footer copy={copy} />
    </div>
  );
}
