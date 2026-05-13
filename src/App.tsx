import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProfileHeader from './components/header/ProfileHeader'
import About from './components/main/About'
import Skills from './components/main/Skills'
import TechStack from './components/main/TechStack'
import Projects from './components/main/Projects'
import Certifications from './components/main/Certifications'
import Recommendations from './components/main/Recommendations'
import InfoCards from './components/main/InfoCards'
import Gallery from './components/main/Gallery'
import ExperienceTimeline from './components/sidebar/ExperienceTimeline'
import FloatingChat from './components/ui/FloatingChat'
import {
  profile,
  skills,
  techStack,
  projects,
  experience,
  certifications,
  recommendations,
  galleryImages,
  memberGroups,
  speakingEvents,
} from './data/portfolio'

export default function App() {
  return (
    <>
      <Navbar />
      <ProfileHeader profile={profile} />

      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6">
        {/* Left column */}
        <div className="flex-1 min-w-0 space-y-5">
          <About bio={profile.bio} />
          <Skills skillGroups={skills} />
          <TechStack techStack={techStack} />
          <div id="projects" className="scroll-mt-14"><Projects projects={projects} /></div>
          <Certifications certifications={certifications} />
          <Recommendations recommendations={recommendations} />
          <Gallery images={galleryImages} />
        </div>

        {/* Right sidebar */}
        <aside id="experience" className="lg:w-[340px] shrink-0 space-y-5 scroll-mt-14">
          <ExperienceTimeline experience={experience} />
          <InfoCards
            memberGroups={memberGroups}
            speakingEvents={speakingEvents}
            socialLinks={profile.socialLinks}
          />
        </aside>
      </main>

      <Footer />
      <FloatingChat />
    </>
  )
}
