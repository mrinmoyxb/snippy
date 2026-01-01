export default function ForgotPassword(){
    return(
        <div className="w-screen h-screen bg-white flex justify-center items-center">
            <div className="h-[80%] w-[45%] border rounded-4xl p-10 border-gray-300">

                <div className="w-full h-1/4 flex flex-col justify-center items-center text-2xl font-bold">
                    <div className="w-full flex text-xs text-black mb-10 cursor-pointer">
                        <i class="ri-arrow-left-s-line"></i>
                        <p>Back</p>
                    </div>
                    <p>Forgot Password</p>
                </div>

                <div className="w-full flex justify-center items-center text-gray-500 text-center mb-10 text-s">
                    <p>Enter the email associated with your account and we will email you a verification code to reset you password</p>
                </div>

                <div className="flex flex-col justify-center items-center w-full">
                    <form action="" className="flex flex-col justify-center items-center w-[80%] mt-10">
                        <input type="email" placeholder="Enter your email" name="email" className="p-2 h-11 w-full rounded-lg border border-gray-400" required/>
                        <button type="submit" className="w-full bg-blue-600 h-11 rounded-lg font-semibold text-white mt-5">Continue</button>
                    </form>
                </div>

            </div>
        </div>
    )
}