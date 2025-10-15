
import { FaRegEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { getResumeAPI, updateResumeAPI } from '../service/allAPI';
import React, { useState } from 'react'
import Swal from 'sweetalert2';


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 800,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflowY:'auto',
    maxHeight:'90vh'
};

function Edit({resumeId,setUserInput}) {
const [inputSkill, setInputSkill] = useState("")
    const [editUserInput, setEditUserInput] = useState({
       id:"",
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

    const [open, setOpen] = React.useState(false);
    const handleOpen = () =>{
        setOpen(true);
        getEditResume(resumeId)
    }
    const handleClose = () => setOpen(false);

    const SkillsSuggestionArray = ["HTML", 'CSS', 'JAVASCRIPT', 'REACT', 'MONGODB', "NODE JS"]
    console.log(resumeId);

    const getEditResume=async (resumeId)=>{
        try{
            const result=await getResumeAPI(resumeId)
            console.log(result);
            setEditUserInput(result.data)
            
        }
        catch (erorr){
            console.log(erorr);
            
        }
    }
    console.log(editUserInput);

      const addSkill = (inputSkill) => {
        console.log("uesr input skill:" + inputSkill);
        if (inputSkill) {
            if (editUserInput.skill.includes(inputSkill)) {
                alert("given skill already existing.....add another......")
            }
            else {
                setEditUserInput({ ...editUserInput, skill: [...editUserInput.skill, inputSkill] })
            }
        }

    }


    const removeSkill = (skill) => {
        console.log(skill);
        setEditUserInput({ ...editUserInput, skill: editUserInput.skill.filter(item => item != skill) })

    }


    const updateResume =async ()=>{
  // const result =  updateAResumeAPI(resumeId,editeditUserInput)
  // console.log(result);

   try {
    const result = await updateResumeAPI(resumeId, editUserInput);
    console.log(result);
    setUserInput(result.data)

    if (result.status === 200) {
      Swal.fire({
        title: "Updated Successfully!",
        text: "Your resume has been updated.",
        icon: "success",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK",
      });
      handleClose(); // close modal after success (optional)
    } else {
      Swal.fire({
        title: "Update Failed!",
        text: "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#d33",
        confirmButtonText: "Try Again",
      });
    }
  } catch (error) {
    console.error(error);
    Swal.fire({
      title: "Error!",
      text: "An unexpected error occurred. Please check your network or try again later.",
      icon: "error",
      confirmButtonColor: "#d33",
      confirmButtonText: "OK",
    });
  }
  
}
    


    
    return (
        <div>

            <button onClick={handleOpen} className='btn btn-primary  align-items-center d-flex justify-content-center btn-lg ' ><FaRegEdit /></button>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2" className='d-flex justify-content-center'>
                        Edit Your Resume
                    </Typography>
                    <div id="modal-modal-description" sx={{ mt: 2 }}>

                        <div>
                            <h1>Contact Details</h1>
                            <div className='d-flex row p-3'>
                               <TextField value={editUserInput.professionalDetails.email} onChange={(e) => setEditUserInput({ ...editUserInput, professionalDetails: { ...editUserInput.professionalDetails, email: e.target.value } })} id="email" label="Email" variant="standard" />
                                                       <TextField value={editUserInput.professionalDetails.phone} onChange={(e) => setEditUserInput({ ...editUserInput, professionalDetails: { ...editUserInput.professionalDetails, phone: e.target.value } })} id="phone" label="Phone Number" variant="standard" />
                                                       <TextField value={editUserInput.professionalDetails.github} onChange={(e) => setEditUserInput({ ...editUserInput, professionalDetails: { ...editUserInput.professionalDetails, github: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                                                       <TextField value={editUserInput.professionalDetails.linkedin} onChange={(e) => setEditUserInput({ ...editUserInput, professionalDetails: { ...editUserInput.professionalDetails, linkedin: e.target.value } })} id="linkedin" label="LinkedIn Profile link" variant="standard" />
                                                       <TextField value={editUserInput.professionalDetails.portfolio} onChange={(e) => setEditUserInput({ ...editUserInput, professionalDetails: { ...editUserInput.professionalDetails, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />

                            </div>
                        </div>

                        <div>
                            <h1>Education Details</h1>
                            <div className='d-flex row p-3'>
                                 <TextField value={editUserInput.educationData.course} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, course: e.target.value } })} id="course" label="Course Name" variant="standard" />
                                                        <TextField value={editUserInput.educationData.college} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, college: e.target.value } })} id="college" label="College Name" variant="standard" />
                                                        <TextField value={editUserInput.educationData.university} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                                                        <TextField value={editUserInput.educationData.year} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, year: e.target.value } })} id="year" label="Year of Passout" variant="standard" />
                                

                            </div>
                        </div>

                        <div>
                            <h1>Professional Details</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.experience.jobrole} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, jobrole: e.target.value } })} id="job-or-internship" label="Job or Internship" variant="standard" />
                                                        <TextField value={editUserInput.experience.company} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, company: e.target.value } })} id="company" label="Company Name" variant="standard" />
                                                        <TextField value={editUserInput.experience.joblocation} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, joblocation: e.target.value } })} id="company-location" label="Location" variant="standard" />
                                                        <TextField value={editUserInput.experience.duration} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                            </div>
                        </div>

                       <div>
                    <h1>Skills</h1>
                    <div className='d-flex align-items-center justify-content-between'>

                        <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} sx={{ width: "600px" }} id="skill" label="Add Skill" variant="standard" />
                        <Button onClick={() => addSkill(inputSkill)} variant="outlined">Add</Button>
                    </div>
                    <div className='mt-3'>
                        <h4>Suggestions</h4>
                        <div className='d-flex flex-wrap gap-4 mt-3'>
                            {
                                SkillsSuggestionArray.map((userSkill) => (
                                    <Button onClick={() => addSkill(userSkill)} key={userSkill} variant="outlined">{userSkill}</Button>
                                ))
                            }

                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Added Skills:</h4>
                        {editUserInput.skill.map((item) => (
                            <span key={item} className='btn btn-primary me-2 mb-2'>
                                {item}
                                <button onClick={() => removeSkill(item)} className='btn text-light p-0 ms-2'>X</button>


                            </span>
                        ))}
                    </div>


                </div>

                        <div>
                            <h1>Professional Summary</h1>
                            <div className='d-flex row p-3'>
                                {/* multiline is used to get more lines or spaces like  for typing  */}
                                <TextField multiline row={5} id="summary" label="write a Short Summary Of Yourself" variant="standard" />
                            </div>
                        </div>

                        <div className='d-flex justify-content-end gap-4'>
                            <Button variant='outlined'>Clear</Button>
                            <Button onClick={updateResume} variant='outlined'>Update</Button>

                        </div>

                    </div>
                </Box>
            </Modal>





        </div>
    )
}

export default Edit