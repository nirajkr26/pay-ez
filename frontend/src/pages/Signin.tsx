import { useState } from "react"
import { BottomWarning } from "../components/BottomWarning"
import { Button } from "../components/Button"
import { Heading } from "../components/Heading"
import { InputBox } from "../components/InputBox"
import { SubHeading } from "../components/SubHeading"
import { BaseUrl } from "../config/config"
import axios from "axios"
import { useNavigate } from "react-router-dom"


const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()

  const handleSignin = async() =>{
    try{
      const response = await axios.post(BaseUrl + "/user/signin",{
        email,
        password
      })
      
      localStorage.setItem("token",response.data.token)
      navigate("/dashboard")
    }catch(err:any){
      console.log(err.response.data.message)
    }
  }
  return (
    <div className="bg-slate-800 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label={"Sign in"} />
          <SubHeading label={"Enter your credentials to access your account"} />

          <InputBox placeholder={"john@gmail.com"} label={"Email"}  onChange={e => {setEmail(e.target.value)}}/>
          <InputBox placeholder={"John@123"} label={"Password"} onChange={e=> {setPassword(e.target.value)}}/>
          <div className="pt-4">
            <Button onClick={handleSignin} label={"Sign In"} />
          </div>
          <BottomWarning label={"Don't have an account?"} buttonText={"Sign up"} to={"/signup"} />
        </div>
      </div>
    </div>
  )
}

export default Signin