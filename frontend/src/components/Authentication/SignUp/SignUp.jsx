import SignUpButton from "./SignUpButton"
import google from "../../../assets/google-logo.svg"
import github from "../../../assets/github-logo.svg"
import { useState } from "react"

export default function SignUp(){

    const[showPassword, setPassword] = useState(false);

    return(
        <div className="h-screen w-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[65%] grid grid-cols-2 grid-rows-1 border-none outline-0 rounded-4xl">

                <div className="bg-white flex flex-col justify-start items-center border rounded-tl-4xl rounded-bl-4xl overflow-hidden border-gray-300 border-r-0">
                    <div className="h-1/5 w-full flex flex-col justify-start items-start text-3xl p-10">
                        <div>
                            <span className="text-gray-500">Create your{" "}<span className="font-bold text-black">Snippy</span>{" "}account</span>
                        </div>
                        <p className="text-base text-gray-500 text-x">Short links, long reach.</p>
                    </div>

                    <div className="h-3/5 w-full flex flex-col justify-center items-center p-10">
                        <form className="flex flex-col justify-center items-center gap-3 h-full w-full">
                            <input type="text" placeholder="Name" name="name" className="border border-gray-400 w-full p-2 h-11 rounded-lg" required/>
                            <input type="email" placeholder="Email" name="email" className="border border-gray-400 w-full p-2 h-11 rounded-lg" required/>
                            <div className="w-full relative">
                                <input type={showPassword ? "text" : "password"} placeholder="Password" name="password" className="border border-gray-400 w-full p-2 h-11 rounded-lg pr-10" required/>
                                <i className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-black ${showPassword ? "ri-eye-off-fill" : "ri-eye-fill"}`} onClick={()=>setPassword(prev=>!prev)}/>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 h-11 rounded-lg font-semibold text-white mt-5">Sign Up</button>
                            <div className="w-full flex justify-center items-center">
                                <p className="text-xs">Already have an account? <span className="font-bold">Log In</span></p>
                            </div>
                        </form>
                    </div>

                    <div className="flex items-center w-full">
                        <div className="grow border-t border-gray-300 ml-10"></div>
                        <span className="text-gray-500 text-sm mx-5">or</span>
                        <div className="grow border-t border-gray-300 mr-10"></div>
                    </div>


                    <div className="h-1/5 w-full flex justify-start items-center p-10 gap-5">
                        <SignUpButton url={google} name="Sign Up with Google"/>
                        <SignUpButton url={github} name="Sign Up with Github"/>
                    </div>

                </div>

                <div className="h-full w-full flex justify-center items-center rounded-tr-4xl rounded-br-4xl overflow-hidden bg-red-700">
                    <img className="h-full w-full object-cover" src="https://i.pinimg.com/736x/bb/e3/d1/bbe3d1311e239cbbe3ffaff5cb0433ee.jpg" alt="img" />
                </div>
            </div>
        </div>
    )
}