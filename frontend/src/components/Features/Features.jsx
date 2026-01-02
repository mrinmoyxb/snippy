import FeaturesCard from "./FeaturesCard";
import link from "../../assets/link.png";
import clock from "../../assets/clock.png";
import custom from "../../assets/custom.png";
import flash from "../../assets/flash.png";
import piechart from "../../assets/pie-chart.png";
import shield from "../../assets/shield.png";

export default function Features(){
    return(
        <div className="w-screen h-screen flex flex-col justify-center items-center gap-8">
            
            <div className="flex flex-col justify-center items-center gap-2">
                <p className="text-4xl text-white font-medium text-center">Packed With Powerful Features That Make Every Link Smarter</p>
                <p className="text-center text-(--color-snippy-white)">Discover advanced link management features built for reliability, branding, and smarter insights</p>
            </div>
            
            <div className="flex flex-col justify-center items-center gap-3">
                <div className="w-full flex flex-row justify-between items-center gap-3">
                    <FeaturesCard title="URL Shortening" description="Convert long, complex URLs into short, clean and easy to share links instantly" url={link}/>
                    <FeaturesCard title="Custom Aliases" description="Create human readable, branded short links instead of random strings" url={custom}/>
                    <FeaturesCard title="Link Expiration" description="Set expiration dates so links automatically stop working after a defined time" url={clock}/>
                </div>
                <div>
                    <div className="w-full flex flex-row justify-between items-center gap-3">
                        <FeaturesCard title="Analytics Dashboard" description="Visualize link performance with detailed analytics and real time insights" url={piechart}/>
                        <FeaturesCard title="Instant Redirects" description="Lightning fast redirection ensures zero delay for your users" url={flash}/>
                        <FeaturesCard title="Secure & Scalable Access" description="User authentication, API access, QR codes and email alerts built for growth" url={shield}/>
                    </div>
                </div>
            
            </div>
        </div>
    )
}