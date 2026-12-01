'use client'

import DiagonalPattern from './DiagonalPattern'
import BannerSection from './BannerSection'
import ProfileHeader from './ProfileHeader'
import ContentSection from './ContentSection'
import ContentParagraph from './ContentParagraph'
import SectionBorder from './SectionBorder'
import ExperienceContent from './ExperienceContent'
import Reachout from './Reachout'
import CallToAction from './CallToAction'
import TechStackMarquee from './TechStackMarquee'
import { Reveal } from './Reveal'
import { projects } from '@/data/projects'
import { MasonryProjectCard } from './MasonryProjectCard'
import { faqs } from '@/data/blogs'
import { FAQCard } from './FAQCard'
import GitHubActivity from './GitHubActivity'
import AboutMe from './AboutMe'
import SpotifyPlayer from './SpotifyPlayer'
import { SectionHeading } from './SectionHeading'
import { PROFILE } from '@/data/profile'

export default function NewHeroSection() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink-primary)] transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        {/* Diagonal Patterns */}
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        {/* Main Content */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          {/* Banner Section */}
          <Reveal delay={0.05}>
            <BannerSection />
          </Reveal>

          {/* Profile Header */}
          <Reveal delay={0.1}>
            <ProfileHeader />
          </Reveal>

          {/* Content Flow */}
          <div className="text-base">
            {/* Current Role Section */}
            <Reveal delay={0.05}>
              <ContentSection
                subtitle={PROFILE.roleSubtitle}
                title=""
                className="mt-5"
              >
                <div />
              </ContentSection>
            </Reveal>

            <SectionBorder className="mt-5" />

            {/* Intro & Spotify Section */}
            <Reveal delay={0.05}>
              <ContentSection className="py-7 sm:py-8">
                <ContentParagraph className="mb-5">
                  <span className="font-medium text-[var(--ink-primary)]">{PROFILE.introLead}</span>{" "}
                  {PROFILE.introBody}
                </ContentParagraph>

                <SpotifyPlayer />
              </ContentSection>
            </Reveal>

            <SectionBorder />

            {/* Education & Credentials Section */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8">
                <SectionHeading title="Education & Credentials" className="mb-4" />
                <ExperienceContent />
              </section>
            </Reveal>

            <SectionBorder />

            {/* Projects / Works */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8">
                <SectionHeading title="Projects" actionHref="/projects" />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 items-stretch">
                  {projects.slice(0, 6).map((project) => (
                    <MasonryProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            </Reveal>

            <SectionBorder />

            {/* About & GitHub Activity */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8 space-y-8">
                <AboutMe />
                <GitHubActivity username="aravindreddym-034" />
              </section>
            </Reveal>

            <SectionBorder />

            {/* Thoughts Section */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8">
                <SectionHeading title="Thoughts" actionHref="/blogs" className="mb-3 sm:mb-4" />
                <div className="space-y-0 group">
                  {faqs.map((faq) => (
                    <FAQCard key={faq.id} faq={faq} />
                  ))}
                </div>
              </section>
            </Reveal>

            <SectionBorder />

            {/* Tech Stack Section */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8">
                <TechStackMarquee className="w-full" />
              </section>
            </Reveal>

            <SectionBorder />

            {/* Call to Action */}
            <Reveal delay={0.05}>
              <section className="sm:px-8 px-4 py-7 sm:py-8">
                <CallToAction />
              </section>
            </Reveal>

            <SectionBorder />

            {/* Reachout Section */}
            <Reveal delay={0.05}>
              <div className="pt-2">
                <Reachout />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
