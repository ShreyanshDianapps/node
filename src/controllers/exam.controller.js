const examService=require('../services/exam.service')

const httpError = (status, message) => {
    const err = new Error(message)
    err.status = status
    return err
}

const createExam=async(req,res,next)=>{
    const teacherId = req.user?.userId
    if (!teacherId) {
        return next(httpError(401, 'Unauthorized'))
    }
    const data = req.body?.data ?? req.body ?? {}
    data.teacherId = teacherId
    const exam=await examService.createExam(data)
    res.status(201).json({message:'Exam created successfully',exam})
}
const getExam=async(req,res,next)=>{
    const {id}=req.params
    if (!id) return next(httpError(400, 'Exam id is required'))
    const exam=await examService.getExam(id)
    res.status(200).json({message:'Exam fetched successfully',exam})
}
const updateExam=async(req,res,next)=>{
    const {id}=req.params
    const data=req.body
    if (!id) return next(httpError(400, 'Exam id is required'))
    const exam=await examService.updateExam(id,data)
    if (!exam) return next(httpError(404, 'Exam not found'))
    res.status(200).json({message:'Exam updated successfully',exam})
}
const deleteExam=async(req,res,next)=>{
    const {id}=req.params
    if (!id) return next(httpError(400, 'Exam id is required'))
    const exam=await examService.deleteExam(id)
    if (!exam) return next(httpError(404, 'Exam not found'))
    res.status(200).json({message:'Exam deleted successfully',exam})
}
module.exports={createExam,getExam,updateExam,deleteExam}