import type { FC } from "react"



interface IPros {
    name:string|undefined;
    surname:string;
    age?:number;
    onButtonClick?:()=>void;
}

// interface Icars {
//     name:string;
//     surname:string;
//     age?:number;
    
  
    
// }
const Card:FC<IPros>= ({name,surname,age,onButtonClick}) => {
const handleClick=():void=>{
    onButtonClick?.()
}
  return (
    <div>
      <p>{name}</p>
      <p>{surname}</p>
      {
        age&&(
            <p>{age}</p>
        )
      }

      <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default Card
