import FeaturesCard from "./FeaturesCard"

export default function Features(){
    return(
        <div className="w-screen h-screen flex flex-col justify-center items-center gap-10">
            
            <div className="flex flex-col justify-center items-center">
                <p className="text-4xl text-black font-medium text-center">Packed With Powerful Features That Make Every Link Smarter</p>
                <p className="text-center text-(--color-snippy-white)">Discover advanced link management features built for reliability, branding, and smarter insights</p>
            </div>
            
            <div className="flex flex-col justify-center items-center gap-5">
                <div className="w-full flex flex-row justify-between items-center gap-10">
                    <FeaturesCard/>
                    <FeaturesCard/>
                    <FeaturesCard/>
                </div>
                <div>
                    <div className="w-full flex flex-row justify-between items-center gap-10">
                        <FeaturesCard/>
                        <FeaturesCard/>
                        <FeaturesCard/>
                    </div>
                </div>
            
            </div>
        </div>
    )
}