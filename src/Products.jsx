import SectionHeader from "./SectionHeader"
import ProductCard from "./ProductCard"

/**
 * Products Section Component
 * Displays three main product cards with flip animations
 */
const Products = () => {
    const products = [
        {
            name: "Aqueous Nanoparticle Sol",
            frontImage: "/card-1-image.png",
            backImage: "/card-1-text.png"
        },
        {
            name: "Plasmonic Nanoparticle Substrates",
            frontImage: "/card-2-image.png",
            backImage: "/card-2-text.png"
        },
        {
            name: "Customized Microscope",
            frontImage: "/card-3-image.png",
            backImage: "/card-3-text.png"
        }
    ]

    return (
        <div className="mt-7" id="product">
            <SectionHeader title="products" />
            <div className="products-grid">
                {products.map((product, index) => (
                    <ProductCard
                        key={index}
                        productName={product.name}
                        imageFront={product.frontImage}
                        imageBack={product.backImage}
                    />
                ))}
            </div>
            <div className="products-footer">
                <p className="products-footer-text">
                    *For pricing and lead time please drop a mail to{" "}
                    <a 
                        className="products-footer-link" 
                        href="mailto:contact@aubhaphotonics.com"
                    >
                        contact@aubhaphotonics.com
                    </a>
                </p>
                <p className="products-footer-text">
                    + Free Consulting available for your Microscope upgrades
                </p>
            </div>
        </div>
    )
}

export default Products

/* ============================================
   OLD IMPLEMENTATION - PRESERVED FOR REFERENCE
   ============================================

import SectionHeader from "./SectionHeader"
import Product from "./Product"

const Products = () => {
    return (
        <div className="mt-7" id="product">
            <SectionHeader title="products" />
            <div className="mt-5 flex flex-col sm:flex-col md:flex-row gap-4 md:gap-6 lg:gap-10">
                <Product productName="Aqueous Nanoparticle Sol" imageFront="/card-1-image.png" imageBack="/card-1-text.png" />
                <Product productName="Plasmonic Nanoparticle Substrates" imageFront="/card-2-image.png" imageBack="/card-2-text.png" />
                <Product productName="Customized Microscope" imageFront="/card-3-image.png" imageBack="/card-3-text.png" />
            </div>
            <div className="flex flex-col justify-center items-center mt-3 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl italic px-2 text-center">
                <p className="mb-2">*For pricing and lead time please drop a mail to <a className="text-yellow-500 hover:underline" href="mailto:contact@aubhaphotonics.com">contact@aubhaphotonics.com</a></p>
                <p>+ Free Consulting available for your Microscope upgrades</p>
            </div>
        </div>
    )
}

export default Products

*/