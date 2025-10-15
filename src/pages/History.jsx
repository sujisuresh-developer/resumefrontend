import { Box, Button, Divider } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { deleteResumeAPI, getAllResumeAPI } from '../service/allAPI';


function History() {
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


    const deleteresume=async(id)=>{
      try{
        const result=await deleteResumeAPI(id)
        console.log(result);
        getAllResume()
        
      }
      catch(error){
        console.log(error);
        
      }
    }
  const getAllResume=async()=>{
    const result=await getAllResumeAPI()
    console.log(result);
    setUserInput(result.data)
    
  }
  useEffect(()=>{
    getAllResume()
  },[])



  return (
    <>
    <div>
      <h1 className='text-center mt-5'> Downloaded Resume History</h1>
      <Link to={"/"} style={{marginTop:"-50px"}} className='float-end me-5'> BACK</Link>

      <Box component="section" className='container-fluid'>
        <div className='row mt-5'>

          {userInput?.length>0?userInput?.map((item,index)=>(
          <div className='col-md-4' key={index}>

          

            <Paper elevation={3} sx={{p:2,textAlign:"center"}}>
              <div className='d-flex align-items-center justify-content-center'>
                <h6>Resume Builder:{index+1}</h6>
                <button type='button' onClick={()=>deleteresume(item?.id)}></button>
              </div>
          <h2>{item?.professionalDetails.name}</h2>
          <p>{item?.professionalDetails.jobtitle}</p>
          <p><span>{item?.professionalDetails.location}</span> |<span>{item?.professionalDetails.email}</span>| <span>{item?.professionalDetails.phone}</span></p>
          
         


        </Paper>

          </div>

          )):
          <h1>no resume added</h1>
          }

        </div>

      </Box>

      <div></div>
    </div>
    </>
  )
}

export default History