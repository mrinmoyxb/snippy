import HomePage from "./components/Home/HomePage"
import Features from "./components/Features/Features"
import SignUp from "./components/Authentication/SignUp/SignUp"
import LogIn from "./components/Authentication/LogIn/LogIn"
import ForgotPassword from "./components/Authentication/ForgotPassword/ForgotPassword"
import VerificationCode from "./components/Authentication/ForgotPassword/VerificationCode"

function App() {

  return (
    <div className="bg-[linear-gradient(to_bottom,#1F13FF_0%,#7C76EC_62%,#D9D9D9_98%)]">
      <HomePage/>
      <Features/>
      <SignUp/>
      <LogIn/>
      <ForgotPassword/>
      <VerificationCode mailId = "mrinmoyborah26100@gmail.com"/>
    </div>
  )
}

export default App
