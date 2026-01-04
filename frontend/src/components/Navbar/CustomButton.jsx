export default function CustomButton(props){
    return(
        <div className={`font-medium ${props.bgColor} text-white w-40 h-11 flex justify-center items-center rounded-3xl ${props.border} cursor-pointer`}>
            <p>{props.btnTitle}</p>
        </div>
    )
}