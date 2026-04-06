const Profile=require('../models/profile.model')
const createProfile=async(userId,data)=>{
    const profile=await Profile.create({ userId, ...data })
    return profile
}
const getProfile=async(userId)=>{
    const profile=await Profile.findOne({userId})
    return profile
}
const updateProfile=async(userId,data)=>{
    const profile=await Profile.findOneAndUpdate({userId},{...data},{new:true})
    return profile
}
const deleteProfile=async(userId)=>{
    const profile=await Profile.findOneAndDelete({userId})
    return profile
}
module.exports={createProfile,getProfile,updateProfile,deleteProfile}