export default function NavBar(){
    return (
        <nav className="relative w-full text-white bg-transparent py-6">
            <p className="absolute left-10 top-6 font-bold">Snippy</p>

            <div className="flex justify-center gap-10">
                <p>Home</p>
                <p>Features</p>
                <p>Github</p>
            </div>
        </nav>
    )
}