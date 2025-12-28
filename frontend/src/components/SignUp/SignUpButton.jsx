export default function SignUpButton(props){
    return(
        <div className="h-9 w-50 bg-white flex flex-row justify-center items-center gap-1 text-xs rounded-lg border border-gray-300">
            <img src={props.url} alt="logo" className="h-4 w-4"/>
            <p>Sign Up with {props.name}</p>
        </div>
    )
}