// components/ProjectDetail.js
'use client';

import React from 'react';

// Icons ko alag components banana saaf-suthra tareeka hai
const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

const GridIcon = () => (
    // Step 1: Hover effect ke liye 'group' class add ki gayi hai
    <div className="group grid grid-cols-2 gap-1 p-2">
        {/* Dots ko hover par gehra kaala karne ke liye classes add ki gayi hain */}
        <span className="block w-1.5 h-1.5 bg-gray-500 rounded-full transition-colors group-hover:bg-black"></span>
        <span className="block w-1.5 h-1.5 bg-gray-500 rounded-full transition-colors group-hover:bg-black"></span>
        <span className="block w-1.5 h-1.5 bg-gray-500 rounded-full transition-colors group-hover:bg-black"></span>
        <span className="block w-1.5 h-1.5 bg-gray-500 rounded-full transition-colors group-hover:bg-black"></span>
    </div>
);


// Project details ke liye data
const projectDetails = [
    { label: 'Publish Date', value: 'March 15, 2024' },
    { label: 'Client', value: 'Lorem Ipsum Inc.' },
    { label: 'Project Type', value: 'Website Re-design' },
    { label: 'Duration', value: '3 Weeks 2 Days' },
];


export default function ProjectDetail() {

    const handlePrevClick = () => {
        console.log("Previous project clicked");
    };

    const handleNextClick = () => {
        console.log("Next project clicked");
    };

    return (
        // Step 2: Section ki padding py-24 se py-16 kar di gayi hai
        <section className="bg-[#f0f2f5] py-16 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">

                {/* === Upper Content Section === */}
                {/* Step 3: Mobile par behtar gap ke liye 'gap-8' add kiya gaya hai */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
                    
                    {/* Left Column: Title and Description */}
                    <div className="lg:col-span-2">
                        {/* Step 3: Mobile par font size chota kiya gaya hai */}
                        <h1 className="text-4xl md:text-6xl font-extrabold text-black tracking-tighter uppercase">
                            Prime Insights
                        </h1>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Perferendis repudiandae fugia rchitecto beatae reprehenderit vitae recus andae debitis facere quidem animi placeat delt axime cuuntur at volup tatib uod numquam pariatur libero laborum laudantium non. Vitae optio distinctio earum the facere magni natus eaque esse corporis dolorem arerse Similique fugiat autem nostrum ullam cum est sunt magni maxime magnis dis parturient montes nascetur ridiculus mus faucibus sed eros dapibus excepturi
                        </p>
                    </div>

                    {/* Right Column: Project Details */}
                    {/* Step 3: Mobile par details ko behtar dikhane ke liye 'mt-8' add kiya gaya hai */}
                    <div className="mt-8 lg:mt-0 grid grid-cols-2 gap-y-8 gap-x-4">
                        {projectDetails.map(detail => (
                            <div key={detail.label}>
                                <h3 className="text-base font-bold text-black">{detail.label}</h3>
                                <p className="mt-1 text-gray-500">{detail.value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* === Divider and Navigation Section === */}
                <div className="mt-16 pt-6 border-t border-gray-300">
                    <div className="flex justify-between items-center">
                        {/* Prev Button */}
                        <button onClick={handlePrevClick} className="flex items-center space-x-2 font-bold text-sm uppercase tracking-wider text-black hover:text-gray-600 transition">
                            <ArrowLeftIcon />
                            <span>Prev</span>
                        </button>

                        {/* Grid Icon Button */}
                        <button aria-label="View all projects">
                            <GridIcon />
                        </button>

                        {/* Next Button */}
                        <button onClick={handleNextClick} className="flex items-center space-x-2 font-bold text-sm uppercase tracking-wider text-black hover:text-gray-600 transition">
                            <span>Next</span>
                            <ArrowRightIcon />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}