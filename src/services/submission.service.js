const Submission=require('../models/submission.model')
const createSubmission=async(data)=>{
    const submission=await Submission.create(data)
    return submission
}
const getSubmission=async(id)=>{
    const submission=await Submission.findById(id)
    return submission
}
const updateSubmission=async(id,data)=>{
    const submission=await Submission.findByIdAndUpdate(id,data,{new:true})
    return submission
}
const deleteSubmission=async(id)=>{
    const submission=await Submission.findByIdAndDelete(id)
    return submission
}
module.exports={createSubmission,getSubmission,updateSubmission,deleteSubmission}