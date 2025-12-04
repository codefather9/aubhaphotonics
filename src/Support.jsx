import SectionHeader from "./sectionHeader"

const Support = () => {
    return (
        <div className="mt-7">
            <SectionHeader title="support" />
            <div className="flex justify-between mt-5">
                <a href="https://iieciitgn.com/" target="_blank"><img className=" h-25 w-25" src="iiec.png" alt="IIT Gandhinagar IIEC" /></a>
                <a href="https://stbi.gujarat.gov.in/" target="_blank"><img className=" h-25 w-25" src="biotech.png" alt="Biotech" /></a>
                <a href="https://khatuask.wixsite.com/nprl" target="_blank"><img className=" h-25 w-25" src="nprl.png" alt="NPRL" /></a>
                <a href="https://www.nidhi-prayas.org/#parentVerticalTab11" target="_blank"><img className=" h-25 w-25" src="dst-nidhi.png" alt="DST NIDHI" /></a>
                <a href="https://btm.gujarat.gov.in/" target="_blank"><img className=" h-25 w-25" src="gsbtm.png" alt="GSBTM" /></a>
                <a href="https://niperahm.ac.in/department/department-of-medical-devices/" target="_blank"><img className=" h-25 w-25" src="niper.png" alt="NIPER-A CMD" /></a>
            </div>
        </div>
    )
}

export default Support