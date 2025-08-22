'use client'

import { useState } from 'react'
import Image from 'next/image'

// Data (Theek hai)
const teamMembers = [
  { name: 'David Cooper', role: 'App Developer', gender: 'male', img: '/images/Testimonial/testamonial3.jpg', socials: ['ig', 'db'] },
  { name: 'Jessica Rose', role: 'Web Designer', gender: 'female', img: '/images/Testimonial/testamonial2.jpg', socials: ['fb', 'ig', 'pi', 'db'] },
  { name: 'Brian Cumin', role: 'Creative Director', gender: 'male', img: '/images/Testimonial/testimonial1.jpg', socials: ['fb'] },
  { name: 'Sarah Blake', role: 'Branch Manager', gender: 'female', img: '/images/Testimonial/testamonial4.jpg', socials: ['ig'] },
  { name: 'Lauren Miles', role: 'Branch Manager', gender: 'female', img: '/images/Testimonial/testamonial5.jpg', socials: ['pi', 'db'] },
]

// Icons
const icons = {
  fb: (props) => <svg {...props} viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  ig: (props) => <svg {...props} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
  pi: (props) => <svg {...props} viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.1 14.4c-1.8 0-3.3-1.4-3.3-3.3 0-1.5.9-2.7 2.2-3.1.2-.1.4.1.5.3l.4 1.2c.1.3 0 .6-.2.7-1 .6-1.3 1.6-1.3 2.5 0 1.2 1 2.2 2.2 2.2s2.2-1 2.2-2.2c0-1.7-1-3.2-2.7-3.2-2.1 0-3.8 1.7-3.8 3.8 0 1.1.4 2.1 1.1 2.7.1.1.1.2.1.4l-.1 1c0 .2-.2.3-.3.2zM16 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z"/></svg>,
  db: (props) => <svg {...props} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.03 2.82-7.5 4.4z"></path></svg>,
  arrow: (props) => <svg {...props} viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H8M17 7V16" /></svg>,
}

export default function TeamList() {
  const [hoveredMember, setHoveredMember] = useState(null);

  return (
    <section className="w-full bg-[#EFEFEF] py-20 md:py-24 -mt-24">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border-2 border-neutral-300/80 rounded-3xl shadow-sm">
          <div className="divide-y divide-neutral-200/70">
            {teamMembers.map((member, index) => {
              const isHovered = hoveredMember === member.name;
              const cornerClasses = 
                index === 0 ? 'rounded-t-3xl' :
                index === teamMembers.length - 1 ? 'rounded-b-3xl' : '';

              return (
                <div
                  key={member.name}
                  onMouseEnter={() => setHoveredMember(member.name)}
                  onMouseLeave={() => setHoveredMember(null)}
                  className={`relative flex justify-between items-center px-6 py-6 sm:px-8 sm:py-7 group transition-colors duration-300
                    ${isHovered ? 'bg-black' : 'bg-white'} ${cornerClasses}`}
                >
                  
                  {/* == IMAGE WAPAS AA GAYI HAI == */}
                  <div 
                    className={`absolute top-1/2 left-[70%] transform -translate-x-1/2 -translate-y-1/2 
                               pointer-events-none z-10 transition-all duration-300 ease-in-out
                               ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  >
                    <Image
                      src={member.img}
                      alt={member.name}
                      width={140}
                      height={140}
                      className="rounded-full object-cover"
                    />
                  </div>
                  
                  {/* Left-side content */}
                  <div className="relative z-20 flex items-baseline gap-x-4">
                    {/* Default state: Naam aur Role */}
                    <div className={`flex items-baseline gap-x-4 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                       <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">{member.name}</h3>
                       <span className="text-neutral-500">/ {member.role}</span>
                    </div>

                    {/* Hover state: Naam aur Icons */}
                    <div className={`absolute top-1/2 left-0 transform -translate-y-1/2 flex items-center gap-3 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{member.name}</h3>
                      {member.socials.map(iconKey => {
                        const Icon = icons[iconKey];
                        return <Icon key={iconKey} className="w-5 h-5 fill-current text-white opacity-80" />;
                      })}
                    </div>
                  </div>

                  {/* Right-side content ('About' link) */}
                  <a
                    href="#"
                    className={`relative z-20 flex items-center gap-2 text-sm font-bold tracking-wider transition-colors duration-300
                      ${isHovered ? 'text-white' : 'text-neutral-800'}`}
                  >
                    <span>ABOUT {member.gender === 'male' ? 'HIM' : 'HER'}</span>
                    <div className="transition-transform group-hover:translate-x-1">
                      {icons.arrow({
                        className: "w-[18px] h-[18px]",
                        stroke: "currentColor",
                        strokeWidth: "2.2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      })}
                    </div>
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}