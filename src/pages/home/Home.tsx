import Card from "../../core/shared/components/card/Card"

const Home = () => {
    const dt=[
        {
            name:"sheyx",
            surname:"sheyxov",
          
        },{
            name:"yunus",
            surname:"yunusov",
               
        }
      

    ]

      const handleClickButton=()=>{
            console.log("homeda klik edildi")}
  return (
    <>
    {
        dt?.map((item,index:number,)=>{
            return (
                <Card name={item?.name}  surname={item?.surname}  key={index} onButtonClick={handleClickButton}/>
            )
        })
    }
    </>
  )
}

export default Home
