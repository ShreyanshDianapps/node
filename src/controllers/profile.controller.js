const ProfileService=require('../services/profile.service')
const createProfile=async(req,res)=>{
    const {userId}=req.user
    const data = req.body?.data ?? req.body ?? {}
    const profile=await ProfileService.createProfile(userId,data)
    res.status(201).json({message:'Profile created successfully',profile})
}
const getProfile=async(req,res)=>{
    const {userId}=req.user
    const profile=await ProfileService.getProfile(userId)
    res.status(200).json({message:'Profile fetched successfully',profile})
}
const updateProfile=async(req,res)=>{
    const {userId}=req.user
    const data = req.body?.data ?? req.body ?? {}
    const profile=await ProfileService.updateProfile(userId,data)
    res.status(200).json({message:'Profile updated successfully',profile})
}
const deleteProfile=async(req,res)=>{
    const {userId}=req.user
    const profile=await ProfileService.deleteProfile(userId)
    res.status(200).json({message:'Profile deleted successfully',profile})
}
module.exports={createProfile,getProfile,updateProfile,deleteProfile}