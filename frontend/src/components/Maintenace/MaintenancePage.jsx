import TakeBackHome from "./TakeBackHome";

export default function MaintenancePage(){
    return(
        <div className="w-screen h-screen bg-white flex justify-center items-center">
            <div className="w-[90%] h-[90%] flex flex-col justify-center items-center">
                <h2 className="text-4xl"><span className="font-bold">Snippy</span> is sharpening its scissors</h2>
                <p className="text-xl text-gray-500">Our servers are momentarily unavailable. We'll be back shortly</p>
                <TakeBackHome/>
            </div>
        </div>
    )
}