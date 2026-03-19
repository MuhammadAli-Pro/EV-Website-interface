import { useEffect, useState } from "react"
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";


const App = () => {

  let heroData =[
    {text1:"Drive into",text2:"What you Love"},
    {text1:"Indulge",text2:"Your Passions"},
    {text1:"Give in to",text2:"Your Passions"},
  ]

  const [heroCount,setheroCount]= useState(0);
  const [playStatus,setplayStatus]= useState(false);

  useEffect(()=>{
    setInterval(() => {
      setheroCount((count)=>{return count===2?0:count+1

      })
    }, 3000);  
  },[])

  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar/>
      <Hero
      setplayStatus={setplayStatus}
      heroData={heroData[heroCount]}
      heroCount={heroCount}
      setheroCount={setheroCount}
      playStatus={playStatus}
      />
    </div>
  )
}

export default App
