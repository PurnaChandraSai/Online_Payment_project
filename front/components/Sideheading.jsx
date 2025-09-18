
export function Sideheading({line1 , line2}){
    return(
        <div className="flex justify-center items-center flex-col w-[300px]">
         <div className="text-lg  text-[oklch(0.5_0_0)]  "> {line1} </div>
         <div className="text-lg  text-[oklch(0.5_0_0)] p-1 "> {line2} </div>
        </div>
    )
}