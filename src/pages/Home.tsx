import React, { use } from 'react'
import Modeinput from '../components/Modeinput'
import Modeoutput from '../components/Modeoutput'
import { useState } from 'react'

const Home = () => {

  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [footer, setFooter] = useState("");
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();

    if (lowerMood.includes("happy")) {
      setSubject("Feeling Great!");
      setFooter("Keep smiling :)");
    } else if (lowerMood.includes("sad")) {
      setSubject("It's Okay to Feel Sad");
      setFooter("Sending you virtual hugs.");}
      else if (lowerMood.includes("angry")) { 
        setSubject("Let's Calm Down");
        setFooter("Take a deep breath.");
      }
      else{
        setSubject("Mood Not Recognized");
        setFooter("Please try again with a different mood.");
      }

      setGenerated(true);
  }

  const handleReset = () => {
    setMood("");
    setSubject("");
    setFooter("");
    setGenerated(false);
  }

  return (
    <div className='max-w-xl mx-auto p-6 mt-20 rounded-lg shadow-sm bg-gray-200 space-y-6'>
      <h2 className='text-2xl font-bold text-gray-800 text-center'>ModeMail Generator</h2>

      <Modeinput mood={mood} setMood={setMood} 
      onGenerate= {handleGenerate}
      disabled = {generated} 
      />

      <Modeoutput subject={subject} footer={footer}
      onReset={handleReset}/>
    </div>
  )
}

export default Home
