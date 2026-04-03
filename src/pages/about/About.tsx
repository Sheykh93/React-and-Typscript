import Card from "../../core/shared/components/card/Card"

const About = () => {
const dt=[{
    name:"rasim",
    surname:"ismayilov",
    age:15
},{
    name:"kazim",
    surname:"bekirov",
    age:8
},

]

const handleClickButton=()=>{
    console.log("aboutda klik edildi")
}
  return (
    <div>
{
    dt?.map((item,index)=>{


        return(
            <Card name={item?.name}  surname={item?.surname}  key={index} age={item?.age} onButtonClick={handleClickButton}/>
        )
    })
}
        
    </div>
  )
}

export default About