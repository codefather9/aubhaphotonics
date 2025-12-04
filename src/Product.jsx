const Product = (elem) => {
    return (
        <div className=" flex-col flex w-1/3 border-2 border-yellow-500 rounded-lg items-center justify-center p-3">
            <h1 className="font-bold text-blue-200">{elem.productName}</h1>
            <div className="mt-3 w-[300px] h-[250px] relative text-justify transform-3d duration-700 hover:rotate-y-180">
                <div className="absolute backface-hidden w-full h-full">
                    <img className="w-full h-full" src={elem.imageFront} />
                </div>
                <div className="absolute backface-hidden rotate-y-180 w-full h-full bg-white">
                    <img className="w-full h-full" src={elem.imageBack} />
                </div>
            </div>
        </div>
    )
}

export default Product