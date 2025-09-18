import { useEffect, useState } from "react"
import { Bottombutton } from "./Bottombutton"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Balance } from "./balance";
import { Appbar } from "./Appbar";

export function Useraccount() {
    const [users, setuser] = useState([])
    const [filter, setfilter] = useState("");
    // const [query , Setquery] = useState("");


    //deboucing
    useEffect(() => {
        const timer = setTimeout(() => {
            axios.get("http://localhost:3000/api/v1/user/bulk?filter=" + filter)
                .then(response => {
                    setuser(response.data.users)
                })
        }, 500);
        return () => clearTimeout(timer);

    }, [filter])



    const [firstname, setfirstname] = useState("");

    useEffect(() => {
        async function data() {
            const updatedtoken = localStorage.getItem("token");
            console.log(updatedtoken);

            const response = await axios.get("http://localhost:3000/api/v1/user/signeduser", {
                headers: {
                    authorization: "Bearer " + updatedtoken
                }
            });
            setfirstname(response.data.firstname)
        }
        data();
    }, []);


    return (
        <>

            <div className="h-[200px] bg-grey-300 rounded-xl ml-15 mr-15 flex flex-col pt-3 pl-3 ">
                <div className="ml-3 pb-1 text-xl "> <b> user </b>  </div>
                <input type="text" placeholder="username" onChange={(e) => {
                    setfilter(e.target.value)
                }} className="h-[40px] w-full rounded-xl border b-gray-300 p-2" />
                {users
                .filter(user => user.firstname !== firstname)
                .map((user, index) => (
                    
                        <div key={index}> <User user={user} /></div>
                    
                ))}
            </div>
        </>
    )
}


function User({ user }) {



    const navigate = useNavigate();

    return (
        <>
            <div className="flex  justify-between m-4">

                <div className="flex jus items-center">
                    <div className="mr-3  w-8 h-8 rounded-full flex justify-center items-center bg-slate-400 ">  {user.firstname.charAt(0)}  </div>
                    <div>  {user.firstname}  </div>
                </div>
                <div>
                    <Bottombutton onClick={(e) => {
                        navigate("/send?id=" + user.userId + "&name=" + user.firstname);
                    }} label={"Send Money"} />
                </div>
            </div>
        </>
    )
}