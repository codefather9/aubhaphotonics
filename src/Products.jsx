import SectionHeader from "./sectionHeader"
import Product from "./Product"

const Products = () => {
    return (
        <div className="mt-7" id="product">
            <SectionHeader title="products" />
            <div className="mt-5 flex gap-10">
                <Product productName="Aqueous Nanoparticle Sol" imageFront="/card-1-image.png" imageBack="/card-1-text.png" />
                <Product productName="Plasmonic Nanoparticle Substrates" imageFront="/card-2-image.png" imageBack="/card-2-text.png" />
                <Product productName="Customized Microscope" imageFront="/card-3-image.png" imageBack="/card-3-text.png" />
            </div>
            <div className="flex flex-col justify-center items-center mt-3 text-2xl italic">
                <p>*For pricing and lead time please drop a mail to <a href="mailto:contact@aubhaphotonics.com">contact@aubhaphotonics.com</a></p>
                <p>+ Free Consulting available for your Microscope upgrades</p>
            </div>
        </div>
    )
}

export default Products