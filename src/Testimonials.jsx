import SectionHeader from "./sectionHeader"

const Testimonials = () => {
    return (
        <div className="mt-7">
            <SectionHeader title="testimonials" />
            <div className="flex text-left bg-gray-800 rounded-lg p-5 mt-5">
                <img className="w-3/7 h-25 w-25 mr-2 float-lef border-2 border-yellow-500 rounded-lg mr-5" src="/sanjay.png" />
                <p className="text-justify text-sm">"We have been looking for the best way to visualise rough stones, AuBha's suggestions & assembled device helped us see things at a
                    resolution not seen till now in any of the systems available in the market."
                    <br /><br />-- Sanjay Paladiya, R&amp;D, Shree Ramkrishna Exports Pvt. Ltd</p>
            </div>
        </div>
    )
}

export default Testimonials