import {
  Navbar,
  Hero,
  StoryIntro,
  JourneySection,
  FeaturedProjects,
  SkillsSection,
  EngineeringStack,
  ExperienceSection,
  AchievementsSection,
  BeyondCodeSection,
  FinalCTA,
  Footer,
} from './components';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StoryIntro />
        <JourneySection />
        <FeaturedProjects />
        <SkillsSection />
        <EngineeringStack />
        <ExperienceSection />
        <AchievementsSection />
        <BeyondCodeSection />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}

export default App;


