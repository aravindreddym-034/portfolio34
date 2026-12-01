'use client'

import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";
import { TECH_STACK, type TechItem } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

interface TechIconProps {
  tech: TechItem;
  className?: string;
}

function TechIcon({ tech, className = "" }: TechIconProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-2.5 sm:p-3 min-w-[80px] sm:min-w-[88px] group ${className}`}>
      <div className="relative w-8 h-8 sm:w-9 sm:h-9 mb-2 flex items-center justify-center">
        <div className="w-full h-full relative">
          <Image
            src={tech.icon}
            alt={tech.name}
            width={36}
            height={36}
            unoptimized
            className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-lg flex items-center justify-center text-[var(--ink-primary)] text-xs font-semibold">
                    ${tech.name.charAt(0)}
                  </div>
                `;
              }
            }}
          />
        </div>
      </div>

      <span className="text-xs text-center font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] leading-tight transition-colors">
        {tech.name}
      </span>
    </div>
  );
}

interface TechStackMarqueeProps {
  className?: string;
}

export default function TechStackMarquee({ className = "" }: TechStackMarqueeProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="mb-4">
        <SectionHeading title="Stack I use" className="mb-1.5" />
        <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          Tools and technologies I use to clean, model, analyze, and visualize data
        </p>
      </div>

      <div className="relative">
        <Marquee pauseOnHover className="[--duration:80s] [--gap:0.75rem]">
          {TECH_STACK.map((tech, index) => (
            <TechIcon key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </Marquee>

        <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-[var(--background)] to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-[var(--background)] to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}
