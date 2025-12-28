export default function SignUpButton(props){
    return(
        <div className="h-8 w-50 bg-amber-600 flex flex-row justify-center items-center text-sm">
            <img src={props.url} alt="logo" />
            <p>Sign Up with {props.name}</p>
        </div>
    )
}