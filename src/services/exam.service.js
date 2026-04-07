const Exam=require('../models/exam.model')
const createExam=async(data)=>{
    const exam=await Exam.create(data)
    return exam
}
const getExam=async(id)=>{
    
    const exam=await Exam.findById(id)
    if(!exam){
        const err = new Error('Exam not found')
        err.status = 404
        throw err
    }
    return exam
}
const updateExam=async(id,data)=>{
    const exam=await Exam.findByIdAndUpdate(id,data,{new:true})
    return exam
}
const deleteExam=async(id)=>{
    const exam=await Exam.findByIdAndDelete(id)
    return exam
}
module.exports={createExam,getExam,updateExam,deleteExam}