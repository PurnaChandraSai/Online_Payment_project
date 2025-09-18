import { Appbar } from "../components/Appbar"
import { Balance } from "../components/balance"
import { Useraccount } from "../components/Useraccount"

export const Home = ()=>{


    return (
        <div> 
            <Appbar/>
           <Balance />
            <Useraccount />
        </div>
    )
}