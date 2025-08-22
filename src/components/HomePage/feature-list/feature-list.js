



'use client'

import styles from './feature-list.module.css'

const items = [
  {
    num: '01.',
    title: 'Design Mastry',
    body:
      'Duis aute irure dolor in rere henderit in volua sint occaecat cupidatat non proent sun irem frinlla massa dignssim oner manis denis',
  },
  {
    num: '02.',
    title: 'Digital Leaders',
    body:
      'Duis aute irure dolor in rere henderit in volua sint occaecat cupidatat non proent sun irem frinlla massa dignssim oner manis denis',
  },
  {
    num: '03.',
    title: 'Web Experts',
    body:
      'Duis aute irure dolor in rere henderit in volua sint occaecat cupidatat non proent sun irem frinlla massa dignssim oner manis denis',
  },
]

export default function FeatureList() {
  return (
    // Full top: zero top padding + strong negative top margin on all breakpoints
    <section className="w-full bg-neutral-100 -mt-16 md:-mt-32 lg:-mt-48 xl:-mt-56">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {items.map((it) => (
            <div key={it.title} className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className={`${styles.outlineNum} text-4xl md:text-5xl`}>{it.num}</span>
                <h3 className="text-2xl md:text-[28px] font-extrabold tracking-tight text-neutral-900">
                  {it.title}
                </h3>
              </div>
              <p className="text-neutral-700 leading-7 max-w-[42ch]">
                {it.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
