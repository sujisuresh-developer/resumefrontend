import React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { FaRegEdit, FaFileDownload, FaHistory } from 'react-icons/fa';
import { Divider, Paper, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import Edit from './Edit';

function Preview({ userInput, isResumeAdded, resumeId,setUserInput }) {
  console.log(userInput);

  return (
    <Box
      component="section"
      sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}
    >
      {/* Icons */}
      <Stack
        direction="row"
        sx={{ gap: "10px", display: "flex", justifyContent: "flex-end", width: "100%" }}
      >
        {isResumeAdded &&
          <div className='d-flex'>
            {/* Edit */}
            <Edit resumeId={resumeId} setUserInput={setUserInput} />

            {/* Download */}
            <button className="btn btn-primary align-items-center d-flex justify-content-center btn-lg">
              <FaFileDownload />
            </button>
          </div>}

        
        {/* History */}
        <p>
          <Link href={"/history"}>
          <button className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaHistory /></button></Link>

        </p>
        <Link href={"/"}><p className='btn btn-primary'>BACK</p></Link>


      </Stack>
      <div className='mt-1'>
        <Paper elevation={3} sx={{ p: 2, textAlign: "center" }}>
          <h2>{userInput.professionalDetails.name}</h2>
          <p>{userInput.professionalDetails.jobtitle}</p>
          <p><span>{userInput.professionalDetails.location}</span> |<span>{userInput.professionalDetails.email}</span>| <span>{userInput.professionalDetails.phone}</span></p>
          <div className='d-flex gap-3 justify-content-center'>
            <Link href={userInput.professionalDetails.github}>GITHUB</Link>|
            <Link href={userInput.professionalDetails.linkedin}>LINKEDIN</Link>|
            <Link href={userInput.professionalDetails.portfolio}>PORTFOLIO</Link>|

          </div>

          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Summary</Divider>
          <p style={{ textAlign: "justify" }}> {userInput.summary}</p>
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Education</Divider>
          <h5>{userInput.educationData.course}</h5>
          <p> {userInput.educationData.college} | {userInput.educationData.university} |{userInput.educationData.year}</p>
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Professional Experience</Divider>
          <p>{userInput.experience.jobrole}</p>
          <p>{userInput.experience.company} | {userInput.experience.joblocation} | {userInput.experience.duration}</p>
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Skills</Divider>
          <Stack spacing={2} direction={"row"} sx={{ flexWrap: "wrap", gap: "10px" }}>
            {userInput.skill.map((item) => (
              <button className='btn btn-primary'>{item}</button>
            ))}

          </Stack>


        </Paper>

      </div>

    </Box>


  );
}

export default Preview 