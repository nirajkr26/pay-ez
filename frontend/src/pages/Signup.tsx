import { useState } from "react"
import { Heading } from "../components/Heading"
import { SubHeading } from "../components/SubHeading"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { BaseUrl } from "../config/config"
import { InputBox } from "../components/InputBox"
import { Button } from "../components/Button"
import { BottomWarning } from "../components/BottomWarning"

const Signup = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleSingup = async () => {
    try {
      const response = await axios.post(BaseUrl + "/user/signup", {
        firstName,
        lastName,
        email,
        password
      })

      localStorage.setItem("token", response.data.token)
      navigate("/dashboard")
    } catch (err: any) {
      console.log(err.response.data.message)
    }
  }

  return (
    <div className="bg-slate-800 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label={"Sign up"} />
          <SubHeading label={"Enter your information to create an account"} />

          <InputBox onChange={e => {
            setFirstName(e.target.value);
          }} placeholder="John" label={"First Name"} />
          <InputBox onChange={(e) => {
            setLastName(e.target.value);
          }} placeholder="Doe" label={"Last Name"} />
          <InputBox onChange={e => {
            setEmail(e.target.value);
          }} placeholder="john@gmail.com" label={"Email"} />
          <InputBox onChange={(e) => {
            setPassword(e.target.value)
          }} placeholder="John@123" label={"Password"} />

          <div className="pt-4">
            <Button onClick={handleSingup} label={"Sign up"} />
          </div>
          <BottomWarning label={"Already have an account?"} buttonText={"Sign in"} to={"/signin"} />
        </div>

      </div>

    </div>
  )
}

export default Signup