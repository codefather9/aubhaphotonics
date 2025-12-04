const SectionHeader = (elem) => {
    return (
        <div className="flex bg-yellow-500 px-25 py-1 rounded-full w-[400px] m-auto font-mono justify-center">
            <h1 className="font-bold text-black text-3xl">{elem.title.toUpperCase()}</h1>
        </div>
    )
}

export default SectionHeader