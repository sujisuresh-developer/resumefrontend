import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"

//.add resume -post-steps component
//data that occur in reqBody

export const addResumeAPI= async (reqBody)=>{
    return await commonAPI("POST",`${BASEURL}/all-resume`,reqBody)
}

//get a resume


export const getResumeAPI= async (id)=>{
    return await commonAPI("GET",`${BASEURL}/all-resume/${id}`,[])
}


//update resume

export const updateResumeAPI= async (id,reqBody)=>{
    return await commonAPI("PUT",`${BASEURL}/all-resume/${id}`,reqBody)
}

//get all resumes
export const getAllResumeAPI=async()=>{
    return await commonAPI("GET",`${BASEURL}/all-resume`)
}


//

export const deleteResumeAPI=async(id)=>{
     return await commonAPI("DELETE",`${BASEURL}/all-resume/${id}`,{})

}




