const About = () => {
    return (
        <div>
            <div className="flex items-center gap-10">
                <img className="w-1/3" src="/main-picture.png" />
                <h1 className="text-xl font-bold tracking-wide leading-12">AuBha is Blend of <span className="text-yellow-500">Au</span>
                    (Gold) & Abha (Radiance, Π in Pali) <br />
                    Magic happens when Light interact with Gold Nanostructures <br />
                    Transforming Catalysis, Imaging & Sensing <br />
                    Customize your microscope as per your need</h1>
            </div>
            <div className="mt-5 italic text-lg">
                <p>We provide state-of-the-art Gold Nanoparticles of various geometries & surface functionalization
                    which can boost your Catalytic & Sensing application <span className="underline font-semibold">PLUS</span> Portable & Modular spectroscope & microscope
                    to support analysis.</p>
            </div>
        </div>
    )
}

export default About