import { useEffect, useState } from "react"
import { Appbar } from "../components/Appbar"
import { Balance } from "../components/Balance"
import { Users } from "../components/Users"
import axios from "axios"
import { BaseUrl } from "../config/config"


const Dashboard = () => {
  const [balance, setBalance] = useState("")

  useEffect(()=>{
    axios.get(BaseUrl+"/account/balance",{
      headers:{
        "Authorization":"Bearer " + localStorage.getItem("token")
      }
    }).then(response =>{setBalance(response.data.balance.toFixed(2))})
  },[])
  return (
    <div>
      <Appbar />
      <div className="m-8">
        <Balance value={balance} />
        <Users />
      </div>
    </div>
  )
}

export default Dashboard