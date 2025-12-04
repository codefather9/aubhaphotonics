const Footer = () => {
    return (
        <div className="flex justify-between mt-7 p-5 border-y-2 border-yellow-500" id="contact">
            <div>
                <h1 className="text-lg font-bold">Registered Office:</h1>
                <p>19, New Arjunnagar Colony <br />
                    Kalol, Gandhinagar <br />
                    Gujarat - 382372</p>
            </div>
            <div>
                <h1 className="text-lg font-bold">R&D Office:</h1>
                <p>Room no. 302, Research Park <br />
                    IIT Gandhinagar <br />
                    Palaj, Gandhinagar <br />
                    Gujarat - 382355
                </p>
            </div>
            <div>
                <h1 className="text-lg font-bold">Email</h1>
                <p className="text-yellow-500">
                    <a href="mailto:contact@aubhaphotonics.com">contact@aubhaphotonics.com</a> <br />
                    <a href="mailto:aubhaphotonics@gmail.com">aubhaphotonics@gmail.com</a>
                </p>
                <div className="flex gap-2 mt-3">
                    <a href="https://www.linkedin.com/in/aubha-photonics-33829636a" target="_blank">
                        <img src="/linkedin.png" alt="LinkedIn" className="h-8" />
                    </a>
                    <a href="http://www.youtube.com/@AuBhaPhotonics" target="_blank">
                        <img src="/youtube.png" alt="YouTube" className="h-8" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Footer