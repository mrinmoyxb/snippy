import NavBar from "../Navbar/Navbar"
import hashtag from "../../assets/hashtag-g.png";
import link from "../../assets/link.png";
import location from "../../assets/location-r.png";
import magnify from "../../assets/magnify.png";
import bookmark from "../../assets/bookmark.png";
import scissors from "../../assets/scissors.png";
import calendar from "../../assets/calendar.png";
import book from "../../assets/book.png";
import pin from "../../assets/pin.png";

export default function HomePage(){
    return(
        <>
        <NavBar/>
        <div className="h-screen w-screen">
            
            <div className="flex flex-col justify-center items-center h-full w-full">

                <div className="w-full flex justify-center items-center">

                    <div className="h-full w-1/6 flex flex-col items-center justify-center">
                        <div className="absolute left-1/9 rotate-40"><img src={hashtag} alt="pic" className="h-15"/></div>
                        <div className="absolute top-1/4 -rotate-40"><img src={scissors} alt="pic" className="h-20"/></div>
                        <div className="absolute top-68"><img src={location} alt="pic" className="h-20"/></div>
                        <div className="absolute top-1/2 left-1/12"><img src={magnify} alt="pic" className="h-20"/></div>
                    </div>

                    <div className="h-full w-4/6 flex justify-center items-center">
                        <p className="text-white font-medium text-7xl text-center">
                            Shorten, Customize and Track Every Link With <span className="font-semibold">Snippy</span>. The Smarter Way to Share URLs
                        </p>
                    </div>

                    <div className="h-full w-1/6 flex flex-col items-center justify-center">
                        <div className="absolute right-1/9 -rotate-40"><img src={hashtag} alt="pic" className="h-15"/></div>
                        <div className="absolute rotate-20 right-1/9 top-1/4"><img src={calendar} alt="pic" className="h-20"/></div>
                        <div className="rotate-20 absolute top-1/3"><img src={bookmark} alt="pic" className="h-20"/></div>
                        <div className="rotate-30 absolute top-1/2"><img src={book} alt="pic" className="h-20"/></div>
                    </div>
                </div>

                <div className="h-1/8 w-full">
                    <p className="text-center text-xl mt-10 text-(--color-snippy-white) font-normal pl-30 pr-30">
                        Create custom aliases, set expiry durations, generate QR codes instantly, and get real-time analytics. All in a simple, fast, and secure interface built for both individuals and businesses.
                    </p>
                </div>

                <div className="h-1/8 w-full flex justify-center items-center gap-5 mt-10">
                    <input type="text" placeholder="Enter your URL" className="mt-10 mb-10 bg-white px-5 w-2xl h-15 rounded-4xl"></input>
                    <button>generate URL</button>
                </div>

            </div>

        </div>
        </>
    )
}