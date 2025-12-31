import google from "../../../assets/google-logo.svg"
import github from "../../../assets/github-logo.svg"
import SignUpButton from "../SignUp/SignUpButton"
import { useState } from "react"

export default function LogIn(){

    const [showPassword, setPassword] = useState(false);

    return(
        <div className="h-screen w-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[65%] grid grid-cols-2 grid-rows-1 border-none outline-0 rounded-4xl">

                <div className="h-full w-full flex justify-center items-center rounded-tl-4xl rounded-bl-4xl overflow-hidden bg-red-700">
                    <img className="h-full w-full object-cover" src="https://i.pinimg.com/736x/b3/9c/6e/b39c6e4312a5e07c78a99b16f1d9d7ef.jpg" alt="img" />
                </div>

                <div className="bg-white flex flex-col justify-start items-center border rounded-tr-4xl rounded-br-4xl overflow-hidden border-gray-300 border-r border-l-0">
                    <div className="h-1/5 w-full flex flex-col justify-start items-start text-3xl p-10">
                        <div>
                            <span className="text-gray-500">Welcome back to{" "}<span className="font-bold text-black">Snippy</span></span>
                        </div>
                        <p className="text-base text-gray-500 text-x">Log in to manage and share your short links.</p>
                    </div>

                    <div className="h-3/5 w-full flex flex-col justify-center items-center p-10">
                        <form className="flex flex-col justify-center items-center gap-3 h-full w-full">
                            <input type="email" placeholder="Email" name="email" className="border border-gray-400 w-full p-2 h-11 rounded-lg" required/>
                            <div className="relative w-full">
                                <input type={showPassword ? "text" : "password"} placeholder="Password" name="password" className="border border-gray-400 w-full p-2 h-11 rounded-lg pr-10" required/>
                                <i className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-black ${showPassword ? "ri-eye-off-fill" : "ri-eye-fill"}`} onClick={()=>setPassword(prev=>!prev)}></i>
                            </div>
                            <div className="text-xs font-bold text-blue-600 w-full flex justify-end"><p>Forgot Password?</p></div>
                            <button type="submit" className="w-full bg-blue-600 h-11 rounded-lg font-semibold text-white mt-5">Log In</button>
                            <div className="w-full flex justify-center items-center">
                                <p className="text-xs">Don't have an account? <span className="font-bold">Sign Up</span></p>
                            </div>
                        </form>
                    </div>

                    <div className="flex items-center w-full">
                        <div className="grow border-t border-gray-300 ml-10"></div>
                        <span className="text-gray-500 text-sm mx-5">or</span>
                        <div className="grow border-t border-gray-300 mr-10"></div>
                    </div>


                    <div className="h-1/5 w-full flex justify-start items-center p-10 gap-5">
                        <SignUpButton name="Continue with Google" url={google}/>
                        <SignUpButton name="Continue with Github" url={github}/>
                    </div>

                </div>

            </div>
        </div>
    )
}