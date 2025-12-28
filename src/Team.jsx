import SectionHeader from "./SectionHeader"

const Team = () => {
    return (
        <div className="mt-7" id="our-team">
            <SectionHeader title="our team" />
            <div className="mt-5 flex flex-col md:flex-row gap-4 md:gap-5">
                <div className="text-left w-full md:w-1/3 bg-gray-800 rounded-lg p-4">
                    <a href="https://www.linkedin.com/in/gayatri-bhattacharjee-3b0b0212/" target="_blank" rel="noopener noreferrer" className="block">
                        <div className="flex flex-col items-center mb-3">
                            <img className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-lg border-2 border-white shadow-lg" src="/Profile-1.png" alt="Dr. Gayatri K Joshi" />
                            <div className="mt-2 bg-black text-white px-3 py-1 rounded text-center">
                                <p className="font-bold text-sm">Dr. Gayatri K Joshi</p>
                                <p className="text-xs">Founder Director/CTO</p>
                            </div>
                        </div>
                        <p className="text-justify text-xs sm:text-sm leading-relaxed">Gayatri has 15+ years experience in NANOTECHNOLOGY, starting with her graduate work at Purdue University, where she discovered a method of fabricating gold nanostructures platform for advanced sensing. This discovery led to the sensor being utilized in patient samples for early cancer detection. Post PhD, she joined Harvard Medical School & developed nanoparticle-based imaging methods to detect & monitor cancer through cell surface biomarkers. Later, as Research Associate at IIT Gandhinagar, she developed nanostructures for efficient photocatalysis using natural sunlight. In 2025, she founded AuBha Photonics to accelerate the commercialization of products based on precisely engineered nanoparticles. She has 3 patents & over 20 papers in the area of nanotechnology.</p>
                    </a>
                </div>
                <div className="text-left w-full md:w-1/3 bg-gray-800 rounded-lg p-4">
                    <a href="https://www.linkedin.com/in/saumyakanti-khatua-3b0b0212/" target="_blank" rel="noopener noreferrer" className="block">
                        <div className="flex flex-col items-center mb-3">
                            <img className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-lg border-2 border-white shadow-lg" src="/Profile-3.jpg" alt="Dr. Saumyakanti Khatua" />
                        </div>
                        <p className="text-justify text-xs sm:text-sm leading-relaxed">
                            <b>Dr. Saumyakanti Khatua</b>, <br />
                            <span className="italic">Mentor &amp; Scientific Advisor</span><br />
                            <span className="text-xs">An authority in the field of Spectroscopy, Microscopy, Plasmonic &amp; Quantum Materials.</span>
                            <br /><br />
                            Prof. Khatua is an authority in the field of Spectroscopy & Microscopy. Has extensive body of work on optical characteristics of Plasmonic & Quantum materials during his 2 decades long research career. In the due course he learned the development of various optical microscopes like fluorescence, photothermal, Raman & was involved in development of new techniques to improvise on them. Aubha is a Spin-off of his lab, NanoPlasmonics Research Lab. at IIT Gandhinagar.
                        </p>
                    </a>
                </div>
                <div className="text-left w-full md:w-1/3 bg-gray-800 rounded-lg p-4">
                    <a href="https://www.linkedin.com/in/nvspraneeth/" target="_blank" rel="noopener noreferrer" className="block">
                        <div className="flex flex-col items-center mb-3">
                            <img className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-lg border-2 border-white shadow-lg" src="/Profile-2.png" alt="Dr. N V S Praneeth" />
                            <div className="mt-2 bg-black text-white px-3 py-1 rounded text-center">
                                <p className="font-bold text-sm">Dr. N V S Praneeth</p>
                                <p className="text-xs">Founder Director/CEO</p>
                            </div>
                        </div>
                        <p className="text-justify text-xs sm:text-sm leading-relaxed">N V S Praneeth, with Bachelor's &amp; PhD in Chemical Engineering, has worked extensively over last 10 years in developing techniques for various multifunctional nanoparticle synthesis, their Microscopic & Spectroscopic characterization for application in imaging, optoelectronic devices, energy generation, & environmental remediation domains. In the process he built many modular microscopes integrated with PL & Raman spectroscopy. In AuBha Photonics, he oversees the development of #madeinindia Microscopic & Spectroscopic devices for Standalone, Bespoke & Process integration usage. Over the years he has authored over 10 peer-reviewed articles at different capacities.</p>
                    </a>
                </div>
            </div>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/kaushik.jpg" alt="Mr. Kaushik Joshi" />
                            <p className="text-justify text-xs sm:text-sm"><b>Mr. Kaushik Joshi</b><br /> <span className="about-profile-text-inner"><i>MBA</i><br />Head, Sales and Marketing</span></p>
                        </div>
                    </a>
                </div>
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="https://www.linkedin.com/in/ashish-kar-5b0b0212/" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/ashish.jpg" alt="Dr. Ashish Kar" />
                            <p className="text-justify text-xs sm:text-sm"><b>Dr. Ashish Kar</b> <br /> <span className="about-profile-text-inner"><i>Scientific Advisor, Microscopy & Spectroscopy</i> <br /> Ex MSCA PostDoc @KU Leuven</span></p>
                        </div>
                    </a>
                </div>
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="https://www.linkedin.com/in/pramitmazumdar/" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/Profile-4.jpg" alt="Dr. Pramit Mazumdar" />
                            <p className="text-justify text-xs sm:text-sm"><b>Dr. Pramit Mazumdar</b> <br /> <span className="about-profile-text-inner"><i>Scientific Advisor</i><br /> Expert in image processing, AR, VR &amp; digital twin tech.</span></p>
                        </div>
                    </a>
                </div>
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="https://www.linkedin.com/in/soumyadip-sett-5b0b0212/" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/soumyadip-sett.jpg" alt="Dr. Soumyadip Sett" />
                            <p className="text-justify text-xs sm:text-sm"><b>Dr. Soumyadip Sett</b> <br /> <span className="about-profile-text-inner"><i>Scientific Advisor</i><br /> Expert in Surface Engineering, Fluid Transport &amp; Thermal Management.</span></p>
                        </div>
                    </a>
                </div>
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/anirban.png" alt="Dr. Anirban Mondal" />
                            <p className="text-justify text-xs sm:text-sm"><b>Dr. Anirban Mondal</b> <br /> <span className="about-profile-text-inner"><i>Scientific Advisor</i><br /> Computational resources</span></p>
                        </div>
                    </a>
                </div>
                <div className="text-left bg-gray-800 rounded-lg p-3">
                    <a href="https://www.linkedin.com/in/dr-shubham-sharma-5b0b0212/" target="_blank" rel="noopener noreferrer">
                        <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                            <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/shubham.jpg" alt="Dr. Shubham Sharma" />
                            <p className="text-justify text-xs sm:text-sm"><b>Dr. Shubham Sharma</b>, <br /> <span className="about-profile-text-inner"><i>Application Scientist</i><br /> Bioengineering</span></p>
                        </div>
                    </a>
                </div>
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex justify-center">
                    <div className="text-left bg-gray-800 rounded-lg p-3 w-full sm:w-auto">
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start">
                                <img className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-lg" src="/payel.png" alt="Payel Ghosh" />
                                <p className="text-justify text-xs sm:text-sm"><b>Payel Ghosh</b>, <br /> <span className="about-profile-text-inner"><i>Consultant Scientist</i><br /> Optics</span></p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Team