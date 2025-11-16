import SignUpButton from "./SignUpButton";

export default function NavBar(){
    return (
        <nav className="w-full text-(--color-snippy-white) flex flex-row justify-between items-center bg-transparent">
            <div className="w-3/4 flex gap-10 ml-5 mt-6 justify-start items-center">
                <p className="font-bold text-white">Snippy</p>
                <p>Home</p>
                <p>About</p>
                <p>Contact</p>
                <p>Github</p>
            </div>

            <div className="w-1/4 flex gap-10 mr-5 mt-6 justify-end items-center">
                <p>Login</p>
                <SignUpButton/>
            </div>
        </nav>
    )
}