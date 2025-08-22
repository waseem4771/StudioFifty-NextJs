


'use client'

import Image from 'next/image'

// Projects ka data
const leftColumnProjects = [
  { 
    type: 'image',
    title: 'Cosmic Pulse',
    tags: 'Web design, Graphics',
    img: '/images/Grid/grid1.jpg'
  },
  { 
    type: 'text',
    title: 'Nebula Works',
    tags: 'Web design, Graphics',
  },
  { 
    type: 'text',
    title: 'Radiant Shift',
    tags: 'Web design, Graphics',
  },
];

const rightColumnProjects = [
  { 
    type: 'text',
    title: 'Astra Vision',
    tags: 'Web design, Graphics',
  },
  { 
    type: 'text',
    title: 'Orbit Quest',
    tags: 'Web design, Graphics',
  },
  { 
    type: 'image',
    title: 'Vertex Drift',
    tags: 'Web design, Graphics',
    img: '/images/Grid/grid3.jpg'
  },
];

// Arrow Icon
function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Main Section Component
export default function ProjectsGrid() {
  return (
    // == FIX 1: Section ki padding (py) bilkul zero kar di hai ==
    <section className="bg-neutral-100 py-0">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl border border-neutral-300 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Left Column */}
            <div className="divide-y divide-neutral-300">
              {leftColumnProjects.map((project) => (
                <div key={project.title} className="p-8">
                  {project.type === 'image' ? (
                    <div>
                      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6">
                        <Image src={project.img} alt={project.title} fill className="object-cover" />
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <h3 className="text-3xl font-bold text-black">{project.title}</h3>
                          <p className="mt-1 text-neutral-500">{project.tags}</p>
                        </div>
                        {/* == FIX 2: Button par 2D hover effect laga diya hai == */}
                        <button className="h-14 w-14 rounded-full border border-neutral-400 flex items-center justify-center flex-shrink-0
                                           text-black group transition-all duration-300 hover:bg-black hover:text-white">
                          <div className="transition-transform duration-300 group-hover:rotate-45">
                             <ArrowIcon />
                          </div>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="min-h-[160px]">
                      <h3 className="text-3xl font-bold text-black">{project.title}</h3>
                      <p className="mt-1 text-neutral-500">{project.tags}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="divide-y divide-neutral-300 border-t md:border-t-0 md:border-l border-neutral-300">
              {rightColumnProjects.map((project) => (
                 <div key={project.title} className="p-8">
                  {project.type === 'image' ? (
                    <div>
                      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6">
                        <Image src={project.img} alt={project.title} fill className="object-cover" />
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <h3 className="text-3xl font-bold text-black">{project.title}</h3>
                          <p className="mt-1 text-neutral-500">{project.tags}</p>
                        </div>
                         {/* == FIX 2: Button par 2D hover effect laga diya hai == */}
                        <button className="h-14 w-14 rounded-full border border-neutral-400 flex items-center justify-center flex-shrink-0
                                           text-black group transition-all duration-300 hover:bg-black hover:text-white">
                          <div className="transition-transform duration-300 group-hover:rotate-45">
                            <ArrowIcon />
                          </div>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="min-h-[160px]">
                      <h3 className="text-3xl font-bold text-black">{project.title}</h3>
                      <p className="mt-1 text-neutral-500">{project.tags}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}







