import { useState } from "react"

export default function VerificationCode(props){
    const [countDown, setCountDown] = useState(40);
    
    return(
        <div className="w-screen h-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[45%] border rounded-4xl p-10 border-gray-300">

                <div className="w-full h-1/5 flex flex-col justify-center items-center text-2xl font-bold">
                    <div className="w-full flex text-xs text-black mb-10 cursor-pointer">
                        <i class="ri-arrow-left-s-line"></i>
                        <p>Back</p>
                    </div>
                    <p>Enter verification code</p>
                </div>

                <div className="w-full h-1/5 flex flex-col justify-center items-center text-gray-500 text-center mb-10 text-s">
                    <p>The verification code has been sent to the</p>
                    <p className="font-bold text-black">{props.mailId}</p>
                </div>


                <div className="flex flex-col justify-center items-center w-full">
                    <form action="" className="flex flex-col justify-center items-center w-[80%]">
                        <div className="w-full flex justify-center items-center gap-2">
                           {
                                [...Array(4)].map((_, index)=>(
                                    <input key={index} type="text" name="email" inputMode="numeric" maxLength={1} 
                                    className="h-20 w-20 p-4 rounded-lg border border-gray-400 text-center text-3xl leading-0" required/>
                                ))
                            }
                        </div>
                        <button type="submit" className="w-full bg-blue-600 h-11 rounded-lg font-semibold text-white mt-5">Continue</button>
                    </form>
                </div>

                <div className="w-full flex justify-center items-center mt-10 text-gray-500 text-xs font-semibold">
                    <p>Resend after {countDown}</p>
                </div>

            </div>
        </div>
    )
}