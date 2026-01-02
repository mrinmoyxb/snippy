export default function FeaturesCard(props){
    return(
        <div className="w-[286px] h-[290px] px-2.5 py-2.5 bg-amber-50 flex justify-center items-center rounded-2xl">
            <div className="w-full h-full rounded-2xl bg-linear-to-b from-[#c1beff]/95 to-amber-50 flex flex-col justify-center items-center">
                <div className="h-44 w-full rounded-2xl p-2 flex justify-center items-center">
                    <img src={props.url} alt="img" className="h-40"/>
                </div>
                <div className="h-15 w-full rounded-2xl p-2">
                    <p className="font-bold">{props.title}</p>
                    <p className="font-normal text-xs text-gray-600">{props.description}</p>
                </div>
            </div>
        </div>
    )
}