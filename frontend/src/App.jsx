import HomePage from "./components/Home/HomePage"
import Features from "./components/Features/Features"
import SignUp from "./components/Authentication/SignUp/SignUp"
import LogIn from "./components/Authentication/LogIn/LogIn"
import ForgotPassword from "./components/Authentication/ForgotPassword/ForgotPassword"
import VerificationCode from "./components/Authentication/ForgotPassword/VerificationCode"
import SetNewPassword from "./components/Authentication/ForgotPassword/SetNewPassword"
import MaintenancePage from "./components/Maintenace/MaintenancePage"
import FooterPage from "./components/FooterPage/FooterPage"

function App() {

  return (
    <div className="bg-[linear-gradient(to_bottom,#1F13FF_0%,#7C76EC_62%,#D9D9D9_98%)]">
      <HomePage/>
      <Features/>
      <FooterPage/>
      {/* <SignUp/>
      <LogIn/>
      <ForgotPassword/>
      <VerificationCode mailId = "mrinmoyborah26100@gmail.com"/>
      <SetNewPassword/>
      <MaintenancePage/> */}
    </div>
  )
}

export default App
