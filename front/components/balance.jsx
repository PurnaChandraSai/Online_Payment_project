import { useState, useEffect } from "react";
import axios from "axios";

export function Balance() {

  const [balance, usebalance] = useState(0);

  useEffect(() => {
    async function fetchbalance() {
      const updatedtoken = localStorage.getItem("token");
      if(!updatedtoken){
        console.log('it is not logined');
        return;
      }
      
      const response = await axios.get("http://localhost:3000/api/v1/accounts/balance", {
        headers: {
          authorization: "Bearer " + updatedtoken
        }
      })
      
      usebalance((response.data.balance));
      console.log(response.data)
    }
    fetchbalance();
    
  }, [])

  return (

    <div className="flex   items-center h-[50px]   ml-15 mr-15 pt-6 pl-6  text-xl  ">

      <b>Your Balance - Rs {Math.floor(balance)} </b>

    </div>
  )
}