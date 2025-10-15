import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2';

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

function Steps({ setUserInput, userInput, setIsResumeAdded, setIsResumeId }) {
    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const [inputSkill, setInputSkill] = useState("")


    console.log(userInput);







    const SkillsSuggestionArray = ["HTML", 'CSS', 'JAVASCRIPT', 'REACT', 'MONGODB', "NODE JS"]


    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };


    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };



    const addSkill = (inputSkill) => {
        console.log("uesr input skill:" + inputSkill);
        if (inputSkill) {
            if (userInput.skill.includes(inputSkill)) {
                alert("given skill already existing.....add another......")
            }
            else {
                setUserInput({ ...userInput, skill: [...userInput.skill, inputSkill] })
            }
        }

    }


    const removeSkill = (skill) => {
        console.log(skill);
        setUserInput({ ...userInput, skill: userInput.skill.filter(item => item != skill) })

    }

    const renderStepArrayContent = (stepCount) => {
        switch (stepCount) {
            case 0: return (
                <div>
                    <h1>Personal Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.professionalDetails.name} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, name: e.target.value } })} id="name" label="Job Title" variant="standard" />
                        <TextField value={userInput.professionalDetails.jobtitle} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, jobtitle: e.target.value } })} id="job-title" label="Full Name" variant="standard" />
                        <TextField value={userInput.professionalDetails.location} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, location: e.target.value } })} id="location" label="Location" variant="standard" />

                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h1>Contact Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.professionalDetails.email} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, email: e.target.value } })} id="email" label="Email" variant="standard" />
                        <TextField value={userInput.professionalDetails.phone} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, phone: e.target.value } })} id="phone" label="Phone Number" variant="standard" />
                        <TextField value={userInput.professionalDetails.github} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, github: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                        <TextField value={userInput.professionalDetails.linkedin} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, linkedin: e.target.value } })} id="linkedin" label="LinkedIn Profile link" variant="standard" />
                        <TextField value={userInput.professionalDetails.portfolio} onChange={(e) => setUserInput({ ...userInput, professionalDetails: { ...userInput.professionalDetails, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />

                    </div>
                </div>
            )

            case 2: return (
                <div>
                    <h1>Education Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.educationData.course} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, course: e.target.value } })} id="course" label="Course Name" variant="standard" />
                        <TextField value={userInput.educationData.college} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, college: e.target.value } })} id="college" label="College Name" variant="standard" />
                        <TextField value={userInput.educationData.university} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                        <TextField value={userInput.educationData.year} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, year: e.target.value } })} id="year" label="Year of Passout" variant="standard" />

                    </div>
                </div>
            )
            case 3: return (
                <div>
                    <h1>Professional Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.experience.jobrole} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobrole: e.target.value } })} id="job-or-internship" label="Job or Internship" variant="standard" />
                        <TextField value={userInput.experience.company} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="company" label="Company Name" variant="standard" />
                        <TextField value={userInput.experience.joblocation} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, joblocation: e.target.value } })} id="company-location" label="Location" variant="standard" />
                        <TextField value={userInput.experience.duration} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                    </div>
                </div>
            )

            case 4: return (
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
                        {userInput.skill.map((item) => (
                            <span key={item} className='btn btn-primary me-2 mb-2'>
                                {item}
                                <button onClick={() => removeSkill(item)} className='btn text-light p-0 ms-2'>X</button>


                            </span>
                        ))}
                    </div>


                </div>

            )
            case 5: return (
                <div>
                    <h1>Professional Summary</h1>
                    <div className='d-flex row p-3'>
                        {/* multiline is used to get more lines or spaces like  for typing  */}
                        <TextField value={userInput.summary} onChange={e => setUserInput({ ...userInput, summary: e.target.value })} multiline row={5} id="summary" label="write a Short Summary Of Yourself" variant="standard" />
                    </div>
                </div>
            )


        }
    }
    //add resume
    const handleAddResume = async () => {
        const { name, jobtitle, location, email, phone, github, linkedin, portfolio } = userInput.professionalDetails
        const { course, college, university, year } = userInput.educationData
        const { jobrole, company, joblocation, duration } = userInput.experience
        const { skill, summary } = userInput
        if (name && jobtitle && location && email && phone && github && linkedin && portfolio && course && college && university && year && jobrole && company && joblocation && duration && skill.length > 0 && summary) {
            const result = await addResumeAPI(userInput)
            // console.log(result);
            // setIsResumeId(result.data.id)
            console.log("ID:", result.data.id)
            setIsResumeId(result.data.id)
            setIsResumeAdded(true)

            setIsResumeAdded(true)
            Swal.fire({
                title: "Good job!",
                text: "Resume Added Successfully",
                icon: "success"
            });


        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Error! resume Added Failed"

            });
        }

    }
    return (
        <>

            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};
                        if (isStepOptional(index)) {
                            labelProps.optional = (
                                <Typography variant="caption">Optional</Typography>
                            );
                        }
                        if (isStepSkipped(index)) {
                            stepProps.completed = false;
                        }
                        return (
                            <Step key={label} {...stepProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>Reset</Button>
                            <Button className='ms-5' variant='contained' onClick={handleAddResume}>Add Resume</Button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                        {renderStepArrayContent(activeStep)}
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Skip
                                </Button>
                            )}
                            <Button onClick={handleNext}>
                                {activeStep === steps.length - 1 ? 'Finish' :

                                    'Next'}
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>

        </>
    )
}

export default Steps