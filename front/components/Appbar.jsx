import axios from "axios"
import { useEffect, useState } from "react"


export function Appbar(){
    const [firstname , setfirstname] =useState("name");

    useEffect(()=>{
        async function data(){
            const updatedtoken = localStorage.getItem("token");
            console.log(updatedtoken);
            
            const response = await axios.get("http://localhost:3000/api/v1/user/signeduser",{
                headers :{
                    authorization: "Bearer " + updatedtoken
                }
            });  
            setfirstname(response.data.firstname) 
        }
        data();
    },[]);


    return(
        <div className="flex  justify-between items-center h-[50px] border  p-3 rounded-xl mt-20 ml-15 mr-15 bg-slate-200 ">
        
        <div type="text" className="w-[1000px] ">
       PATYM APP
        </div>
        <div className="justify center flex items-center ">
            <div className="mr-10">Username : <b>{firstname.toUpperCase()} </b> </div>
            <div className="mr-3  w-8 h-8 rounded-full flex justify-center items-center bg-slate-400 " >{firstname[0].toUpperCase()}  </div>
        </div>
        </div>
    )
}