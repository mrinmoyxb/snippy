import SignUpButton from "./SignUpButton"

export default function SignUp(){
    return(
        <div className="h-screen w-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[65%] bg-blue-600 grid grid-cols-2 grid-rows-1">

                <div className="bg-white flex flex-col justify-start items-center">
                    <div className="h-1/5 w-full flex flex-col justify-start items-start text-2xl p-10">
                        <div>
                            <span className="text-gray-500">Create your{" "}<span className="font-bold text-black">Snippy</span>{" "}account</span>
                        </div>
                        <p className="text-base text-gray-500">Short links, long reach.</p>
                    </div>
                    <div className="h-3/5 flex justify-center items-center p-10">
                        <form action="">

                        </form>
                    </div>
                    <div className="h-1/5 w-full flex justify-start items-start bg-amber-400 p-10">
                        <SignUpButton/>
                    </div>
                </div>

                <div className="bg-pink-300 flex justify-center items-center">
                    <img className="h-full w-full object-cover" src="https://i.pinimg.com/736x/67/05/fd/6705fd33958534c64fa1e95ddd058679.jpg" alt="img" />
                </div>
            </div>
        </div>
    )
}