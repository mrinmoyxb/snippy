import { useState } from "react"

export default function SetNewPassword(){
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return(
        <div className="w-screen h-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[45%] border rounded-4xl p-10 border-gray-300">

                <div className="w-full h-1/4 flex flex-col justify-center items-center text-2xl font-bold">
                    <div className="w-full flex text-xs text-black mb-10 cursor-pointer">
                        <i class="ri-arrow-left-s-line"></i>
                        <p>Back</p>
                    </div> 
                    <p>Set new password</p>
                </div>

                <div className="w-full flex justify-center items-center text-gray-500 text-center mb-10 text-s">
                    <p>Password requires a minimum of 8 characters and contains a letter, number and symbols</p>
                </div>

                <div className="flex flex-col justify-center items-center w-full">
                    <form action="" className="flex flex-col justify-center items-center w-[80%] mt-10">
                        <div className="w-full relative mb-2">
                            <input type={showNewPassword ? "text" : "password"} placeholder="Enter new password" name="newPassword" className="border border-gray-400 w-full p-2 h-11 rounded-lg pr-10" required/>
                            <i className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-black ${showNewPassword ? "ri-eye-off-fill" : "ri-eye-fill"}`} onClick={()=>setShowNewPassword(prev=>!prev)}/>
                        </div>
                        <div className="w-full relative mt-2">
                            <input type={showConfirmPassword ? "text" : "password"} placeholder="Enter confirm password" name="confirmPassword" className="border border-gray-400 w-full p-2 h-11 rounded-lg pr-10" required/>
                            <i className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-black ${showConfirmPassword ? "ri-eye-off-fill" : "ri-eye-fill"}`} onClick={()=>setShowConfirmPassword(prev=>!prev)}/>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 h-11 rounded-lg font-semibold text-white mt-5">Continue</button>
                    </form>
                </div>

            </div>
        </div>
    )
}