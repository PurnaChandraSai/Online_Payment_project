
export function Inputbox({lable,name,onChange}){

    return (
        <div className="flex flex-col justify-content p-3 w-full "> 
           <div className="font-medium"> {lable}</div> 
            <input  onChange={onChange} placeholder={name} className="border border-gray-300 p-2 rounded-md"/> 
        
        </div>
    )
}