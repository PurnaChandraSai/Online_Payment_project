import { Heading } from "../components/Heading"
import { Inputbox } from "../components/InputBox"
import { Sideheading } from "../components/Sideheading"
import { Bottombutton } from "../components/Bottombutton"
import { Buttonwarning } from "../components/Buttonwarning"
import { Link } from "react-router-dom"
import { useState } from "react"
import axios from 'axios';
import { useNavigate } from "react-router-dom"

export function Signup() {

    const [firstname, setfirstname] = useState("");
    const [lastname, setlastname] = useState("");
    const [password, setpassword] = useState("");
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center h-screen  bg-[oklch(0.5_0_0)] p-10 ">
            <div className=" flex  items-center flex-col w-96 h-[600px]  bg-white rounded-xl p-5">

                <Heading label={"Signup"} />
                <br></br>

                <Sideheading line1={"Enter your information to "} line2={"create an account "} />
                <Inputbox onChange={(e) => setfirstname(e.target.value)} lable={"First name"} name={"Enter the first name"} />
                <Inputbox onChange={(e) => setlastname(e.target.value)} lable={"Last name"} name={"Enter the  Last name"} />
                <Inputbox onChange={(e) => setpassword(e.target.value)} lable={"password"} name={"Enter the  password"} />


                <Bottombutton onClick={ async () => {
                    const response = await axios.post("http://localhost:3000/api/v1/user/signup",
                        {  firstname,
                            lastname,
                            password })
                localStorage.removeItem("token")
                localStorage.setItem("token",response.data.token)
                            navigate("/home");
                }} label={"signup"} />


                
                <Buttonwarning label={"already have an account ?"} buttomtext={"Signin"} to={"/Signin"} />

            </div>
        </div>
    )
}