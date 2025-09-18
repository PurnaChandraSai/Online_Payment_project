import { Bottombutton } from "../components/Bottombutton";
import { Buttonwarning } from "../components/Buttonwarning";
import { Heading } from "../components/Heading";
import { Inputbox } from "../components/InputBox";
import { Sideheading } from "../components/Sideheading";

export function Signin(){
    return(
        <div className="flex justify-center items-center h-screen  bg-[oklch(0.5_0_0)] p-10 ">
        <div className=" flex  items-center flex-col w-96 h-[500px]  bg-white rounded-xl p-5">

        <Heading label={"SignIn"}/>
        <Sideheading line1={"Enter your information to create"} line2={"an account"} />

        <Inputbox lable={"Firstname"} name={"Firstname"}/>
        <Inputbox lable={"Password"} name={"Password"}/>

        <Bottombutton label={"SignIn"} onClick={()=>{
            
        }}/>

        <Buttonwarning label={"doesn't have account ?"} buttomtext={"SignUp"} to={"/signup"}/>
        </div>
       </div> 
    )
}