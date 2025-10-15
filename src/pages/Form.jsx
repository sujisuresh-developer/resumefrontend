import React, { useState } from 'react'
import Preview from '../components/Preview'
import Steps from '../components/Steps'



function Form() {
  const [userInput, setUserInput] = useState({
  
          professionalDetails: {
              name: "",
              jobtitle: "",
              location: "",
              email: "",
              phone: "",
              github: "",
              linkedin: "",
              portfolio: ""
          },
  
          educationData: {
              course: "",
              college: "",
              university: "",
              year: ""
          },
  
          experience: {
              jobrole: "",
              company: "",
              joblocation: "",
              duration: ""
          },
          skill: [],
          summary: ""
  
      })
      const [isResumeAdded,setIsResumeAdded]=useState(false)
      const [resumeId,setIsResumeId]=useState("")
      // console.log(resumeId);
      

  return (
    <>
    <div className="container-fluid">

{ isResumeAdded ?
<div className="row p-5">
      <div className="col-2"></div>
      <div className='col-8'>
         <Preview userInput={userInput} isResumeAdded={isResumeAdded} resumeId={resumeId} setUserInput={setUserInput}/>
         </div>
         <div className='col-2'></div>
         </div>

         :

       
      


      <div className="row mt-5">
      <div className="col-6">
        <Steps setUserInput={setUserInput} userInput={userInput} setIsResumeAdded={setIsResumeAdded} setIsResumeId={setIsResumeId}/>
      

      </div>
      <div className='col-6'>
        <Preview userInput={userInput}/>
      </div>
    </div>
}
</div>

    </>

  )
}


export default Form