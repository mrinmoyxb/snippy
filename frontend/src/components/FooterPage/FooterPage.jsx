export default function FooterPage(){
    return (
        <div className="h-80 w-screen px-30 text-xs mt-20">
            <div className="w-full h-[80%] rounded-2xl flex border border-white bg-linear-to-b from-[#c1beff]/90 to-amber-50/50">
                <div className="w-2/5 flex flex-col justify-center items-end px-10">
                    <p className="font-bold text-4xl text-black">Snippy</p>
                    <p className="">Shorten smarter, share faster</p>
                </div>

                <div className="h-full flex justify-center items-center">
                    <div className="h-[75%] w-px bg-gray-500"></div>
                </div>

                <div className="flex flex-col justify-center items-start ml-10">
                    <div className="flex flex-row gap-5">
                        <p>Contact</p>
                        <p>Github</p>
                        <p>Privacy</p>
                        <p>Terms</p>
                    </div>
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} Snippy. All rights reserved.
                    </p>
                </div>

                <div className="text-gray-500 flex flex-col justify-center ml-50">
                    <div className="flex flex-row text-black text-lg gap-2">
                        <i class="ri-twitter-fill"></i>
                        <i class="ri-github-fill"></i>
                    </div>
                    <div>
                        <p className="text-s text-black"><span className="font-bold text-black">Support:</span> mrinmoyborah26100@gmail.com</p>
                    </div>
                </div>
            </div>
        </div>
    )
}