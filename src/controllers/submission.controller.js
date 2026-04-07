const submissionService=require('../services/submission.service')
const createSubmission=async(req,res,next)=>{
    const {userId}=req.user
    if (!userId) {
        const err = new Error('Unauthorized')
        err.status = 401
        return next(err)
    }
    const data=req.body
    data.studentId = userId
    const submission=await submissionService.createSubmission(data)
    res.status(201).json({message:'Submission created successfully',submission})
}
const getSubmission=async(req,res,next)=>{
    const {id}=req.params
    const submission=await submissionService.getSubmission(id)
    res.status(200).json({message:'Submission fetched successfully',submission})
}
const updateSubmission=async(req,res,next)=>{
    const {id}=req.params
    const data=req.body
    const submission=await submissionService.updateSubmission(id,data)
    res.status(200).json({message:'Submission updated successfully',submission})
}
const deleteSubmission=async(req,res,next)=>{
    const {id}=req.params
    const submission=await submissionService.deleteSubmission(id)
    res.status(200).json({message:'Submission deleted successfully',submission})
}
module.exports={createSubmission,getSubmission,updateSubmission,deleteSubmission}